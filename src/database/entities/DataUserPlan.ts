import { Entity, PrimaryGeneratedColumn, PrimaryColumn, CreateDateColumn, Column, ManyToOne } from 'typeorm';

@Entity("DataUserPlan")
export default class DataUserPlan {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  userId!: string;

  @Column()
  status!: string;

  @Column()
  planId!: string;

  @Column({ type: 'datetime' })
  planExpiryDate!: Date;

  @Column()
  remainingData!: string;

  @Column()
  bandwidthLimit!: string;

  @CreateDateColumn({ type: 'datetime' })
  createdOn!: Date;

  @Column({ type: 'datetime' })
  modifiedOn!: Date;

  @Column({ nullable: true })
  createdBy!: string;

  @Column({ nullable: true })
  modifiedBy!: string;
}