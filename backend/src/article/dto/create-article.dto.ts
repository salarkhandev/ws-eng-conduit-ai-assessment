import { IsOptional, IsString, Matches } from 'class-validator';

export class CreateArticleDto {
  readonly title: string;
  readonly description: string;
  readonly body: string;
  readonly tagList: string[];

  @IsOptional()
  @IsString()
  @Matches(
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\s*,\s*[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})*$/,
    { message: 'Must be comma-separated valid emails' }
  )
  readonly coAuthors?: string;
}
