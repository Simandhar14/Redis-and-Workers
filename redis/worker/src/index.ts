import { createClient } from "redis";

const client = createClient();
async function main() {
  await client.connect();
  console.log("Worker is connected to Redis");
  while (1) {
    const response = await client.brPop("submissionQueue", 0);
    console.log("Processing submission:", response);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Finished processing submission");
  }
}

main();
