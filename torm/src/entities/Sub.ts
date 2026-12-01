import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { MainEntity } from './Main.js';

@Entity()
export class SubEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @ManyToOne(() => MainEntity, main => main.subs, {
    nullable: false,
  })
  main!: Relation<MainEntity>;
}
