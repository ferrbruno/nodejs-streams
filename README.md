# NodeJS Streams

## Description
This project has some examples of NodeJS Streams and how it can be utilized with a Database and Files.

It's useful for when you need to export millions of database rows into a CSV file and download it. You can't load it into your application memory all at once!

## Examples

The most basic examples are located under the `examples` directory. Check those files out to see how streams work.

```
examples/
├── csv-stream.js
├── csv-sync.js
└── index.js
```

There are some useful commands to run those examples:

```sh
npm run example:basic
```

```sh
# This will generate the file "output/generated-sync.csv"
npm run example:sync
```

```sh
# This will generate the file "output/generated-stream.csv"
npm run example:stream
```

> [!TIP]
> The 'sync' and 'stream' examples measures memory utilization for you to see the difference.

## Books API

There's a little app for you to see how streams can actually work in a real world scenario.
The scenario simulates a simple REST API with a Postgres database and information about books.

The only external library used in this app is `typeorm` and some of it's dependencies.

It is under the `src` directory and written in **TypeScript**

```
src/
├── database/
│   ├── index.ts
│   └── seed/
│       └── books.ts
├── entity/
│   └── book.ts
├── index.ts
└── repository/
    └── book.ts
```

### Installation

First, install the project dependencies

```sh
npm i
```

### Run

#### Docker 🐋
Let's run the app and a Postgres 18 Database using Docker Compose

```sh
docker compose up -d
```

### Seed Database
To seed the database with example data, just run the following command and wait for it to finish. It may take a few minutes.

This will generate and insert 1 million books into the database.

```sh
docker compose exec -it app npm run seed:books
```

### Enjoy!

The server will listen on http://localhost:3000 with these routes:
- ["/" Get books and max count](http://localhost:3000)
- ["/download" Download all database books into a CSV](http://localhost:3000/download)
