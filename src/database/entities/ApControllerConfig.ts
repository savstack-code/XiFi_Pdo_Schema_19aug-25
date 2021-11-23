import { Entity, PrimaryGeneratedColumn, PrimaryColumn, CreateDateColumn, Column } from 'typeorm';

@Entity("ApControllerConfig")
export default class ApControllerConfig {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'PdoaId',nullable:true})
  pdoaId!: string;

  @Column()
  locationId!: string;

  @Column()
  customerCode!: string;

  @Column()
  apiBaseUrl!: string;

  @Column({name: 'CreateUserUrlSegment'})
  createUserUrlSegment!: string;

  @Column({name: 'UpdateUserPolicyUrlSegment'})
  updateUserPolicyUrlSegment!: string;

  @CreateDateColumn({type:'date'})
  createdOn!: Date;

  @Column({type:'date'})
  modifiedOn!: Date;

  @Column({ nullable: true })
  createdBy!: string;

  @Column({ nullable: true })
  modifiedBy!: string; 

  @Column({ nullable: true })
  apSource!: string;

}