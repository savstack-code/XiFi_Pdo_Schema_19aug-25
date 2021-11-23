import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity("SSID")
export default class SSID {
  @PrimaryGeneratedColumn()
  identifier!: number;

  @Column()
  providerId!: string;

  @Column()
  locationName!: string;

  @Column()
  state!: string;

  @Column()
  type!: string;

  @Column()
  cpUrl!: string;

  @Column()
  latitude!: string;

  @Column()
  langitude!: string;

  @Column()
  address!: string;

  @Column()
  deviceId!: string;

  @Column()
  status!: string;

  @Column()
  ssid!: string;

  @Column()
  openBetween!: string;

  @Column({ nullable: true, type: "float" })
  avgSpeed!: number;

  @Column({ nullable: true, type: "float" })
  freeBand!: number;

  @Column()
  paymentModes!: string;

  @Column({ type: "datetime", nullable: true })
  createdOn!: Date;

  @Column({ type: "datetime", nullable: true })
  modifiedOn!: Date;

  @Column({ nullable: true })
  createdBy!: string;

  @Column({ nullable: true })
  modifiedBy!: string;

  @Column({ nullable: true })
  description!: string;

  @Column()
  loginScheme!: string;
}
