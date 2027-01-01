import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

// Обробник створюється під час запиту, а не під час збірки:
// у GitHub-режимі без змінних Keystatic він кидає помилку.
export async function GET(request: Request) {
  return makeRouteHandler({ config }).GET(request);
}

export async function POST(request: Request) {
  return makeRouteHandler({ config }).POST(request);
}
