import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum State {
  NEW = 'new',
  USED = 'used',
  RESTORED = 'restored',
}

@Entity()
export class Phone {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ nullable: true, default: null })
  rating!: number;

  @Column({
    type: 'enum',
    enum: State,
    default: State.NEW,
  })
  state!: State;

  @Column('simple-array', { nullable: true })
  apps: string[] = [];
}
