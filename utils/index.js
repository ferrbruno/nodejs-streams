import { performance } from "node:perf_hooks";

export function logMemory(label) {
  const mem = process.memoryUsage();
  // Convert bytes to Megabytes
  const toMB = (bytes) => (bytes / 1024 / 1024).toFixed(2);
  console.log(
    `[${label}] Heap Used: ${toMB(mem.heapUsed)} MB | External: ${toMB(mem.external)} MB | Heap Total: ${toMB(mem.heapTotal)} MB | RSS: ${toMB(mem.rss)} MB`,
  );
}

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function measureStreamPerformance(stream) {
  const startTime = performance.now();
  let totalBytesProcessed = 0;

  stream.on("data", (chunk) => {
    totalBytesProcessed += Buffer.from(JSON.stringify(chunk)).length;
  });

  stream.on("end", () => {
    const endTime = performance.now();
    const durationInSeconds = (endTime - startTime) / 1000;
    const throughputMBps =
      totalBytesProcessed / 1024 / 1024 / durationInSeconds;

    console.log(`--- Stream Performance ---`);
    console.log(`Duration: ${durationInSeconds.toFixed(3)} seconds`);
    console.log(
      `Total Data: ${(totalBytesProcessed / 1024 / 1024).toFixed(2)} MB`,
    );
    console.log(`Throughput: ${throughputMBps.toFixed(2)} MB/s`);
  });
}
