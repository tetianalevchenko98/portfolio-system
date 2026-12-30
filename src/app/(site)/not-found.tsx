import type { Metadata } from "next";
import { NotFoundMessage } from "@/components/sections/NotFoundMessage";

export const metadata: Metadata = {
  title: "Сторінку не знайдено",
};

export default function NotFound() {
  return <NotFoundMessage />;
}
