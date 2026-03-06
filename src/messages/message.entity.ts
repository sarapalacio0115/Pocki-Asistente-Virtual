import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Message {

 @PrimaryGeneratedColumn()
 id: number;

 @Column()
 phone: string;

 @Column()
 text: string;

 @Column()
 response: string;

}
