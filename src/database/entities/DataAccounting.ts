import { Entity, PrimaryGeneratedColumn, CreateDateColumn, Column, ManyToOne } from 'typeorm';

@Entity("DataAccounting")
export default class DataAccounting {

    @PrimaryGeneratedColumn()
    identifier!: number;

    @Column()
    userName!: string;

    @Column({ nullable: true })
    startTime!: string;

    @Column()
    sessionTime!: string;

    @Column()
    dataUsed!: string;

    @Column()
    calledStation!: string;

    @Column()
    callingStation!: string;

    @Column()
    locationId!: string;

    @Column()
    stopTime!: string;

    @Column()
    terminateCause!: string;

    @Column()
    planId!: string;

    @Column({ name: "UserPlanId", type: "int", nullable: true })
    userPlanId!: string;

    @Column()
    status!: string;

    @CreateDateColumn({ type: 'datetime' })
    createdOn!: Date;

    @Column({ type: 'datetime' })
    modifiedOn!: Date;

    @Column({ nullable: true })
    createdBy!: string;

    @Column({ nullable: true })
    modifiedBy!: string;
}
