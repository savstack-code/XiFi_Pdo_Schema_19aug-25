import { Entity, PrimaryGeneratedColumn, PrimaryColumn, CreateDateColumn, Column, ManyToOne } from 'typeorm';

@Entity("DataPlan")
export default class DataPlan {

  @PrimaryGeneratedColumn()
  identifier!: number;

  @Column()
  planName!: string;

  @Column()
  description!: string;

  @Column()
  planId!: string;

  @Column()
  planType!: string;

  @Column()
  bandwidthLimit!: string;

  @Column()
  timeLimit!: string;

  @Column()
  renewalTime!: string;

  @Column()
  status!: string;

  @Column({ type: 'datetime' })
  expiryDate!: Date;

  @Column()
  tokenQuantity!: number;

  @Column()
  tokenValue!: number;

  @Column()
  maximumAdsPerDay!: number;

  @Column()
  validity!: number;

  @Column()
  uot!: string;

  @Column({ type: "decimal", precision: 18, scale: 6, nullable: true })
  priceInRupees!: number

  @Column()
  xiKasuTokens!: number;

  @CreateDateColumn({ type: 'datetime' })
  createdOn!: Date;

  @Column({ type: 'datetime' })
  modifiedOn!: Date;

  @Column({ nullable: true })
  createdBy!: string;

  @Column({ nullable: true })
  modifiedBy!: string;
}