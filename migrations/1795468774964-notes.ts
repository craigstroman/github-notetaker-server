import { MigrationInterface, QueryRunner } from 'typeorm';

export class notes1795468774964 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS public."notes"
      (
        id SERIAL NOT NULL,
        "createdAt" timestamp without time zone NOT NULL DEFAULT now(),
        "updatedAt" timestamp without time zone NOT NULL DEFAULT now(),
        notes character varying NOT NULL,
        repo character varying NOT NULL,
        text character varying NOT NULL,
        "creatorId" integer NOT NULL,

        CONSTRAINT "PK_notes_id" PRIMARY KEY (id),

        CONSTRAINT "FK_notes_creator"
          FOREIGN KEY ("creatorId")
          REFERENCES public."user" (id)
          ON UPDATE NO ACTION
          ON DELETE NO ACTION
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE IF EXISTS public."notes";
    `);
  }
}
