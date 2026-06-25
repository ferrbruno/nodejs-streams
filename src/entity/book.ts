import { Entity, Column, PrimaryColumn } from "typeorm";

@Entity()
export class Book {
  @PrimaryColumn({ type: 'uuid', default: () => "uuidv7()" })
  id!: string;

  @Column({ type: "text" })
  title!: string;

  @Column({ type: "text" })
  author!: string;

  @Column({ type: "text" })
  genre!: string;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createdAt!: Date;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  updatedAt!: Date;
}