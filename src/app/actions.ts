"use server";

import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { Resend } from "resend";

export type ContactField = "name" | "email" | "message";

export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<ContactField, string>> }
  | { status: "success" }
  | { status: "failed" };

const MESSAGE_LIMIT = 1000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const sender = "Портфоліо <onboarding@resend.dev>";
const recipient = "tetiana.levchenko.work@gmail.com";

// Помилку видно в терміналі dev-сервера й у логах Vercel. Ключ із тексту вирізаємо.
function logFailure(error: unknown) {
  const details = error instanceof Error ? `${error.name}: ${error.message}` : JSON.stringify(error);
  console.error("Заявку не надіслано:", details.replace(/(Bearer\s+|re_)[^\s"']+/g, "***"));
}

async function sendLetter(name: string, email: string, message: string): Promise<boolean> {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) throw new Error("Не задано змінну RESEND_API_KEY");

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: sender,
      to: recipient,
      replyTo: email,
      subject: `Заявка з сайту від ${name.replace(/\s+/g, " ")}`,
      text: `Ім'я: ${name}\nПошта: ${email}\n\nПовідомлення:\n${message}`,
    });

    if (error) logFailure(error);
    return !error;
  } catch (error) {
    logFailure(error);
    return false;
  }
}

/** Перевіряє заявку й надсилає її листом. */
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

  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  return { status: (await sendLetter(name, email, message)) ? "success" : "failed" };
}

/** Вимикає режим превʼю чернеток (кнопка в PreviewBanner). */
export async function exitPreview() {
  (await draftMode()).disable();
  redirect("/work");
}
