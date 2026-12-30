// Keystatic не вміє перевіряти унікальність полів, тому про повтор «Порядку» попереджає цей скрипт.
// Збірку він не зупиняє: коли два кейси міняють номерами по черзі, проміжний деплой має пройти.
import { createReader } from "@keystatic/core/reader";
import config from "../keystatic.config.ts";

const cases = await createReader(process.cwd(), config).collections.work.all();
const byOrder = Map.groupBy(cases, ({ entry }) => entry.order);
const repeated = [...byOrder].filter(([, group]) => group.length > 1);

for (const [order, group] of repeated) {
  console.warn(`Warning: order ${order} is used by several cases: ${group.map(({ slug }) => slug).join(", ")}`);
}
