import { faker } from "@faker-js/faker";
import { BookRepository } from "../../repository/book.js";
import { Book } from "../../entity/book.js";

function* generateData() {
  for (let i = 0; i < 1e6; i++) {
    yield BookRepository.create({
      title: faker.book.title(),
      author: faker.book.author(),
      genre: faker.book.genre(),
    });
  }
}

export async function seedDatabase() {
  await BookRepository.manager.transaction(async (transactionalEntityManager) => {
    await transactionalEntityManager.clear(Book);

    for (const book of generateData()) {
      // console.log(`Inserting book ${JSON.stringify(book)}`);
      await transactionalEntityManager.insert(Book, book);
    }
  });
}

await seedDatabase();