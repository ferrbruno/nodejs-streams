import "reflect-metadata";

import { createServer } from "node:http";
import { BookRepository } from "./repository/book.js";
import { pipeline } from "node:stream/promises";
import { Transform } from "node:stream";

const server = createServer(async (req, res) => {
  if (req.method === "GET") {
    if (req.url === "/") {
      res.writeHead(200, {
        "Content-Type": "application/json",
      });

      const [data, total] = await BookRepository.findAndCount({
        take: 10,
      });

      res.write(
        JSON.stringify({
          data,
          total,
        }),
      );

      return res.end();
    }

    if (req.url === "/download") {
      res.writeHead(200, {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="books_export.csv"',
        "Transfer-Encoding": "chunked",
      });

      const stream = await BookRepository.createQueryBuilder()
        .select()
        .stream();

      const transform = new Transform({
        writableObjectMode: true,
        readableObjectMode: false,
        construct(callback) {
          const headers = BookRepository.metadata.columns
            .map((column) => column.propertyName)
            .join(",")
            .concat("\n");

          this.push(headers);

          callback();
        },
        transform(chunk, _, callback) {
          this.push(
            Object.values(chunk)
              .map((value) => `"${value}"`)
              .join(",")
              .concat("\n"),
          );

          callback();
        },
      });

      await pipeline(stream, transform, res);
    }
  }
});

server.listen(3000, () => {
  console.log("Server listening on http://localhost:3000");
});
