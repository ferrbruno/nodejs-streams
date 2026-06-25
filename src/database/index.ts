import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DATABASE_HOST || "localhost",
  port: Number(process.env.DATABASE_PORT) || 5432,
  username: process.env.POSTGRES_USER || "postgres",
  password: process.env.POSTGRES_PASSWORD || "secret",
  database: process.env.POSTGRES_DB || "mydb",
  synchronize: process.env.NODE_ENV !== 'production', // !! Automatically updates database schemas. DO NOT USE IN PRODUCTION !!
  logging: false,
  entities: ["src/entity/**/*.ts"],
  migrations: ["src/migration/**/*.ts"],
  subscribers: [],
});

try {
  await AppDataSource.initialize();
} catch (error) {
  console.log(error);
}