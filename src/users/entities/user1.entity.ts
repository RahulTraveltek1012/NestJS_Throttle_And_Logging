import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('user1')
export class User1Entity {
  @PrimaryGeneratedColumn({ name: 'user_id', type: 'int' })
  userId: number;

  @Column({ name: 'user_name', type: 'text' })
  userName: string;
}
