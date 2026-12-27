"use server";

export type ContactField = "name" | "email" | "message";

export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<ContactField, string>> }
  | { status: "success" }
  | { status: "failed" };

const MESSAGE_LIMIT = 1000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Перевіряє заявку. Листа поки не надсилає: це наступний крок. */
export async function sendApplication(_previous: ContactState, formData: FormData): Promise<ContactState> {
  // Пастка для ботів: відповідаємо як на успіх і нічого не робимо.
  if (formData.get("form_check")) return { status: "success" };

  // Браузер передає перенесення рядка як два символи, а людина бачить один.
  const read = (field: ContactField) => String(formData.get(field) ?? "").replace(/\r\n/g, "\n").trim();
  const name = read("name");
  const email = read("email");
  const message = read("message");

  const errors: Partial<Record<ContactField, string>> = {};

  if (!name) errors.name = "Введіть ваше ім'я";

  if (!email) errors.email = "Введіть вашу пошту";
  else if (!emailPattern.test(email)) errors.email = "Введіть пошту у форматі name@example.com";

  if (!message) errors.message = "Введіть повідомлення";
  else if (message.length > MESSAGE_LIMIT) errors.message = "Повідомлення має бути не довшим за 1000 символів";

  return Object.keys(errors).length > 0 ? { status: "invalid", errors } : { status: "success" };
}
