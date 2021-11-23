import { Entity, PrimaryGeneratedColumn, PrimaryColumn, CreateDateColumn, Column, OneToMany } from 'typeorm';

@Entity("User")
export default class User {

  @PrimaryColumn()
  userID!: string;

  @Column()
  objectType!: string;

  @Column()
  firstname!: string;

  @Column()
  lastName!: string;

  @Column()
  password!: string;

  @Column()
  deviceID!: string;

  @Column({ type: 'datetime', nullable: true })
  validFrom!: Date;

  @Column({ type: 'datetime', nullable: true })
  validTo!: Date;

  @Column()
  status!: string;

  @Column()
  userType!: string;

  @Column()
  mobileNumber!: string;

  @Column()
  logonName!: string;

  @Column()
  emailID!: string;

  @Column()
  reportingUserID!: string;

  @Column()
  image!: string;

  @Column()
  address!: string;

  @Column({ type: 'int', nullable: true })
  pincode!: number;

  @Column()
  apUserName!: string;

  @Column()
  apPassword!: string;

  @Column()
  currentPlanId!: string;

  @Column({ type: 'datetime', nullable: true })
  createdOn!: Date;

  @Column({ type: 'datetime', nullable: true })
  modifiedOn!: Date;

  @Column()
  createdBy!: string;

  @Column()
  modifiedBy!: string;

  @Column()
  gender!: string;

  @Column()
  emailValidationFlag!: string;

  @Column({ type: 'datetime', nullable: true })
  passwordExpiryDate!: Date;
}