import { FlipPage, FlipConfig } from "@/lib/types";
import { decryptPages } from "@/lib/decryption";
import { buildThumbnailUrl } from "@/lib/utils";

/**
 * Load and parse a FlipHTML5 book's config.js into page image URLs.
 */
export async function loadBookConfig(
  id1: string,
  id2: string,
): Promise<{
  config: FlipConfig;
  pages: FlipPage[];
  imageUrls: string[];
  thumbnailUrls: string[];
  bookTitle: string;
  bookDescription?: string;
  firstPageThumb?: string;
  isEncryptionBook: boolean;
}> {
  const configUrl = `https://online.fliphtml5.com/${id1}/${id2}/javascript/config.js`;
  const res = await fetch(configUrl);
  const text = await res.text();

  // Extract json from the config.js file
  // Usually it's window.htmlConfig = {...};
  const jsonMatch = text.match(/htmlConfig\s*=\s*({[\s\S]*?});/);
  if (!jsonMatch) throw new Error("Could not parse book configuration");

  const config: FlipConfig = JSON.parse(jsonMatch[1]);
  let pageData: FlipPage[] = [];

  if (typeof config.fliphtml5_pages === "string") {
    pageData = await decryptPages(config.fliphtml5_pages);
  } else {
    pageData = config.fliphtml5_pages;
  }

  const baseUrl = `https://online.fliphtml5.com/${id1}/${id2}/`;

  const imageUrls = pageData.map((p) => {
    const relativePath = p.n[0]
      .replace(/\\/g, "/")
      .replace("files/large/", "")
      .replace("./", "");
    if (relativePath.indexOf("files/content-page") > -1) {
      return baseUrl + relativePath;
    } else {
      if (relativePath.endsWith(".zip")) {
        return baseUrl + "files/content-page/" + relativePath;
      }
    }
    return baseUrl + "files/large/" + relativePath;
  });

  // Build thumbnail URLs
  const thumbnailUrls = pageData.map((p) => buildThumbnailUrl(p.t, id1, id2));

  const isEncryptionBook = config.loadingConfig?.isEncryptionBook === true;

  return {
    config,
    pages: pageData,
    imageUrls,
    thumbnailUrls,
    bookTitle: config.meta?.title || id2,
    bookDescription: config.meta?.description,
    firstPageThumb: pageData[0]?.t,
    isEncryptionBook,
  };
}

export function extractIdsFromUrl(urlStr: string) {
  try {
    const urlObj = new URL(urlStr.trim());
    const pathParts = urlObj.pathname.split("/").filter((p) => p !== "");
    if (pathParts.length >= 2) {
      return { id1: pathParts[0], id2: pathParts[1] };
    }
    return null;
  } catch {
    return null;
  }
}
