/**
 * We have 3 kinds of Streams:
 * - Readable
 * - Writable
 * - Transform/Duplex
 */

import { pipeline, Readable, Transform, Writable } from "node:stream";

const readable = new Readable({
  construct(callback) {
    callback();
  },
  read() {
    for (let n = 1; n <= 10; n++) {
      this.push(String(n));
    }

    this.push();
  },
});

readable.on("data", (chunk) => {
  console.log(`Readable 'data' event: ${chunk.toString()}`);
});

const transform = new Transform({
  transform(chunk, _, callback) {
    const result = Number(chunk.toString()) / 2;
    this.push(String(result));

    callback();
  },
});

const writable = new Writable({
  write(chunk, _, callback) {
    console.log(`Writable: ${chunk.toString()}`);

    callback();
  },
});

// We can chain it like this, but it's messy
// readable.pipe(transform).pipe(writable);

pipeline(
  readable,
  transform,
  writable,
  (err) => {
    if (err) {
      console.error("Pipeline failed.", err);
    } else {
      console.log("Pipeline succeeded.");
    }
});
