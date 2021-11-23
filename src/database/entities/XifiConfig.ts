import { Entity, PrimaryGeneratedColumn, PrimaryColumn, CreateDateColumn, Column, ManyToOne} from 'typeorm';

@Entity("XifiConfig")
export default class XifiConfig {

  @PrimaryColumn()
  id!: number;

  @Column({ type: 'uuid'})
  xifiPdoaId!: string;

  @Column()
  xifiPdoaPublicKey!: string;

  @Column()
  xifiPdoaPrivateKey!: string;

  @Column()
  keyExp!: string;

  @Column()
  cpUrl!: string;

  @CreateDateColumn({type:'date'})
  createdOn!: Date;

  @Column({type:'date'})
  modifiedOn!: Date;

  @Column({ nullable: true })
  createdBy!: string;

  @Column({ nullable: true })
  modifiedBy!: string; 
}