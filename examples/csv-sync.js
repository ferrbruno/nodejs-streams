import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { logMemory } from "../utils/index.js";

const memoryInterval = setInterval(() => {
  logMemory("Interval");
}, 500);

function generateData() {
  const data = [];

  for (let i = 0; i < 1e7; i++) {
    data.push({
      id: i,
      name: `Name ${i}`,
      value: Math.random() * 1000,
    });
  }

  return data;
}

const data = generateData();

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const headers = ["ID", "Name", "Value"];

if (!existsSync("output")) {
  mkdirSync("output", { recursive: true });
}

const fileContent =
  headers.join(",") +
  "\n" +
  data
    .map(
      (item) =>
        `"${item.id}","${item.name}","${currencyFormatter.format(item.value)}"`,
    )
    .join("\n");

writeFileSync("output/generated-sync.csv", fileContent);

clearInterval(memoryInterval);
logMemory("File Write End");
