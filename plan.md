# User Story: Add Co-Authors to Articles

**As a user, I want to add co-authors to my articles so that multiple people can edit them together.**

---

## Basic Requirements

- Co-authors field accepts comma-separated email addresses.
- Co-authors can edit the article.
- Last save wins when multiple people edit simultaneously.

---

## Implementation Plan

### 1. Backend Changes

#### 1.1. `article.entity.ts`
- Add `coAuthors` as a nullable text field.
- Update the `toJSON` method to handle `coAuthors` being `null` gracefully (e.g., output `coAuthors: null` or `undefined` if not set).

#### 1.2. Migration: `AddCoAuthorsToArticle.ts`
- Create a new migration file to add a `co_authors` column as `TEXT NULL` to the `article` table.
- Ensure migration is backward compatible: existing articles get `NULL` for `co_authors`.

#### 1.3. `mikro-orm.config.ts`
- Register the new migration in MikroORM's configuration.

#### 1.4. `create-article.dto.ts`
- Add `coAuthors` as an optional string field.
- Add validation for comma-separated email addresses (e.g., using regex or a custom validator).
- Note: DTO receives a plain string; parsing is handled in the service.

#### 1.5. `article.service.ts`
- Map `coAuthors` in both `create` and `update` methods.
- In the `update` method, add permission check:
  - Parse `coAuthors` string by splitting on commas and trimming spaces.
  - Compare against `user.email` (not `user.id`).
  - If the user is not the original author and not in the co-authors list, throw `ForbiddenException`.
- "Last save wins" is handled by the existing overwrite logic; no versioning needed.

---

### 2. Frontend Changes

#### 2.1. `frontend/src/types/article.ts`
- Add `coAuthors?: string` to the `Article` interface.
- Add `coAuthors?: string` to the `ArticleForEditor` interface.
- Update `articleDecoder` to accept an optional `coAuthors` string.

#### 2.2. `ArticleEditor.slice.tsx`
- Add `coAuthors: ''` to the initial state of the `article` object.

#### 2.3. `ArticleEditor.tsx`
- Add a text input field for `coAuthors` in the editor form.
  - Placeholder: `Co-authors (comma-separated emails)`

#### 2.4. `ArticlePage.tsx`
- Display the co-authors list below the article title.
- Update edit permission logic:
  - Parse `coAuthors` using optional chaining to avoid null errors.
  - Allow editing if the current user is the original author or is in the co-authors list.
  - Show the Edit button only when the user has permission.

---

### 3. AWS Considerations

- **ECS Fargate backend:** Stateless; no changes needed.
- **Aurora MySQL:** Add a `TEXT` column for `co_authors` via migration. Run migration during low-traffic periods.
- **CloudFront, S3, API Gateway:** No changes required.
- **Migration:** Fully backward compatible.

---

## Implementation Order

1. Entity, migration, and config changes.
2. DTO validation.
3. Service permission logic and field mapping.
4. Frontend types and decoder.
5. Redux slice.
6. Editor form field.
7. Article page display and edit permission.
8. Final verification of null handling throughout.

---

## Regression Checklist

- [ ] Existing articles have `NULL` for `coAuthors` and the app handles this gracefully.
- [ ] Original author retains full edit access at all times.
- [ ] Users not in the co-authors list receive a `ForbiddenException` when attempting to edit.
- [ ] All other pages and features remain unchanged.

---

## Task Progress

- [x] Analyze requirements and read all relevant files
- [x] Draft plan.md with detailed implementation steps and regression checklist
- [ ] Implement backend entity, migration, and config changes
- [ ] Implement DTO validation for coAuthors
- [ ] Implement service logic for coAuthors and permission checks
- [ ] Update frontend types and decoder
- [ ] Update Redux slice for coAuthors
- [ ] Add coAuthors field to ArticleEditor form
- [ ] Update ArticlePage to display co-authors and enforce edit permissions
- [ ] Verify null handling and regression checklist
