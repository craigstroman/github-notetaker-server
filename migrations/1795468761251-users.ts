import { MigrationInterface, QueryRunner } from 'typeorm';

export class users1795468761251 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE public."user"
      (
        id SERIAL NOT NULL,
        "createdAt" timestamp without time zone NOT NULL DEFAULT now(),
        "updatedAt" timestamp without time zone NOT NULL DEFAULT now(),
        name character varying NOT NULL,
        email character varying NOT NULL,
        provider character varying NOT NULL,
        oauth_id character varying NOT NULL,
        CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY (id)
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE public."user";
    `);
  }
}
