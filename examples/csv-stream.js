import { createWriteStream, existsSync, mkdirSync } from "node:fs";
import { pipeline, Readable, Transform } from "node:stream";
import { logMemory } from "../utils/index.js";

const memoryInterval = setInterval(() => {
  logMemory("Interval");
}, 500);

function* generateData() {
  for (let i = 0; i < 1e8; i++) {
    yield {
      id: i,
      name: `Name ${i}`,
      value: Math.random() * 1000,
    };
  }
}

const readable = Readable.from(generateData());

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const headers = ["ID", "Name", "Value"];

const transform = new Transform({
  objectMode: true,
  construct(callback) {
    this.push(headers.join(",").concat("\n"));
    callback();
  },
  transform(chunk, encoding, callback) {
    chunk.value = currencyFormatter.format(chunk.value);
    this.push(
      Object.values(chunk)
        .map((value) => `"${value}"`)
        .join(",")
        .concat("\n"),
    );
    callback();
  },
});

if (!existsSync("output")) {
  mkdirSync("output", { recursive: true });
}

const fileStream = createWriteStream("output/generated-stream.csv");

pipeline(
  readable,
  transform,
  fileStream,
  (err) => {
    clearInterval(memoryInterval);
    logMemory("Stream End");

    if (err) {
      console.error("Pipeline failed:", err);
    } else {
      console.log("Pipeline succeeded.");
    }
  },
);
