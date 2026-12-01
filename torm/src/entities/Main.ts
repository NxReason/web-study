import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { SubEntity } from './Sub.js';

@Entity()
export class MainEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @OneToMany(() => SubEntity, sub => sub.main, {
    cascade: true,
  })
  subs!: Relation<SubEntity[]>;
}
