import { Entity, PrimaryGeneratedColumn, PrimaryColumn, CreateDateColumn, Column, OneToMany } from 'typeorm';

@Entity("AppProvider")
export default class AppProvider {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'AppProviderId', type: 'uuid'})
  appProviderId!: string;

  @Column()
  authUrl!: string;

  @Column()
  email!: string;

  @Column()
  phone!: string;

  @Column()
  name!: string;

  @Column({ type: 'int', nullable: true })
  rating!: number;

  @Column({ name: 'KeyCertificate' })
  keyCertificate!: string;

  @Column()
  status!: string;

  @CreateDateColumn({type:'date'})
  createdOn!: Date;

  @Column({type:'date'})
  modifiedOn!: Date;

  @Column({ nullable: true })
  createdBy!: string;

  @Column({ nullable: true })
  modifiedBy!: string;
 
}