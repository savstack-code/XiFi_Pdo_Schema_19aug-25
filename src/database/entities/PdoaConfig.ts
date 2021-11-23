import { Entity, PrimaryGeneratedColumn, PrimaryColumn, CreateDateColumn, Column, ManyToOne} from 'typeorm';

@Entity("PdoaConfig")
export default class XifiConfig {

  @PrimaryColumn()
  id!: number;

  @Column( {name: 'PdoaId'})
  pdoaId!: string;

  @Column()
  pdoaPublicKey!: string;

  @Column()
  pdoaPrivateKey!: string;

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