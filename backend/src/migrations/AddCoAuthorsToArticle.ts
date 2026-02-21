import { Migration } from '@mikro-orm/migrations';

export class AddCoAuthorsToArticle extends Migration {
  async up(): Promise<void> {
    this.addSql(
      'alter table `article` add column `co_authors` text null;'
    );
  }

  async down(): Promise<void> {
    this.addSql(
      'alter table `article` drop column `co_authors`;'
    );
  }
}
