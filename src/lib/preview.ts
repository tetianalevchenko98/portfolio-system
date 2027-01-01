import { cookies } from "next/headers";
import config from "../../keystatic.config";

/** Доступ до превʼю чернеток: токеном, який Keystatic ставить у cookie після входу через GitHub. */

// `null` у локальному режимі: там кейси читаються з диска і входу немає.
export const previewRepo =
  config.storage.kind === "github" && typeof config.storage.repo === "string" ? config.storage.repo : null;

/**
 * `null`, якщо превʼю не дозволене: немає cookie, токен застарів або в людини немає права змінювати репозиторій.
 * Перевірка права потрібна, бо cookie з будь-яким своїм токеном може підставити хто завгодно.
 */
export async function getPreviewAccess(): Promise<{ token: string | null } | null> {
  if (!previewRepo) return { token: null };

  const token = (await cookies()).get("keystatic-gh-access-token")?.value;
  if (!token) return null;

  const response = await fetch(`https://api.github.com/repos/${previewRepo}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!response.ok) return null;

  const { permissions } = (await response.json()) as { permissions?: { push?: boolean } };
  return permissions?.push ? { token } : null;
}

/** Файл з гілки main на GitHub: для картинок, яких ще немає в деплої. */
export async function readRepoFile(file: string, token: string): Promise<Buffer | null> {
  const address = file.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(`https://api.github.com/repos/${previewRepo}/contents/${address}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.raw+json" },
    cache: "no-store",
  });
  return response.ok ? Buffer.from(await response.arrayBuffer()) : null;
}
