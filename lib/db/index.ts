import type { BooksRepository } from "@/lib/db/repository.types";
import { postgresBooksRepository } from "@/lib/db/repositories/postgres-repo";

/**
 * 数据仓储工厂。
 *
 * 统一使用 Postgres (postgres-js)，通过 DATABASE_URL 连接（Vercel / VPS / 本地脚本）。
 * 模块的 import 不会触发实际连接（惰性单例），因此在任何平台上安全 import 本文件。
 */
export function getBooksRepository(): BooksRepository {
    return postgresBooksRepository;
}

export * from "@/lib/db/repository.types";
