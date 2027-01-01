import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { getPreviewAccess } from "@/lib/preview";

/** Вмикає режим превʼю й відкриває кейс. Сюди веде кнопка «Preview» в адмінці. */
export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug") ?? "";
  // Лише символи, дозволені в адресі кейсу: так переспрямування не вийде за межі /work/.
  if (!/^[a-z0-9-]+$/.test(slug)) return new Response("Неправильна адреса кейсу.", { status: 400 });

  if (!(await getPreviewAccess())) {
    return new Response("Превʼю недоступне. Увійди в адмінку (/keystatic) і натисни «Preview» ще раз.", {
      status: 401,
    });
  }

  (await draftMode()).enable();
  redirect(`/work/${slug}`);
}
