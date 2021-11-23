import { Entity, PrimaryGeneratedColumn, PrimaryColumn, CreateDateColumn, Column, OneToMany } from 'typeorm';

@Entity("PdoaUser")
export default class PdoaUser {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'PdoaId', type: 'uuid'})
  pdoaId!: string;

  @Column({ name: 'UserName'})
  userName!: string;

  @Column({ name: 'Password' })
  password!: string;
  
  @Column({ name: 'EmailId', nullable: true })
  emailId!: string;

  @Column({ type: 'datetime', nullable: true })
  validFrom!: Date;

  @Column({ type: 'datetime', nullable: true })
  validTo!: Date;
  
  @Column({ type: 'datetime', nullable: true })
  passwordExpiryDate!: Date;

  @Column({ name: 'Status', nullable: true })
  status!: string;

  @Column({ type: 'datetime', nullable: true })
  createdOn!: Date;

  @Column({ type: 'datetime', nullable: true })
  modifiedOn!: Date;

  @Column({ name: 'CreatedBy', nullable: true })
  createdBy!: string;

  @Column({ name: 'ModifiedBy', nullable: true })
  modifiedBy!: string;
}