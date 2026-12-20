# Repository agent instructions

## Communication

- User-facing explanations and summaries are in Japanese.
- Keep code identifiers and existing technical terminology in English unless an established Japanese UI label already exists.

## Repository layout

- `app/front/`: Vue 3 + TypeScript + Vite frontend.
- `app/back/`: Spring Boot + Java backend.
- Work from the repository root unless a command explicitly requires another directory.
- Do not edit generated or vendored output such as `app/front/node_modules/`, `app/front/dist/`, `app/back/target/`, or local Maven caches.
- Preserve unrelated working-tree changes; inspect `git status` before editing and do not revert changes you did not make.

## Frontend conventions

- Run frontend commands from `app/front/`.
- Use Vue 3 Single-File Components with `<script setup lang="ts">`.
- Keep existing import aliases and relative import patterns. The `#` alias points to `src/`; `vite.config.ts` also resolves the shared normalization package.
- Keep DTO/interface/class pairs in `src/components/main/dto/` and entity/interface/class pairs in `src/components/main/entity/`.
- Preserve blank initialization values, numeric constants, comments, and naming patterns used by nearby components unless the task requires a refactor.
- Use `structuredClone(toRaw(value))`-style isolation when copying props or entities that are edited locally before save.
- Emit saved or cancelled DTO/entity values through existing `send-*` events rather than mutating parent state directly.
- Route declarations belong in `src/router.ts`; route path constants belong in `src/routePathConstants.ts`.
- Reuse shared classes and constants from `seijishikin-jp-normalize` and `seijishikin-jp-normalize_common-tool` instead of duplicating business constants.
- Reuse global form layout and styling classes from `src/style.css` and nearby component-specific CSS before introducing new styles.
- Use Japanese labels and validation messages consistently with existing political-finance reporting UI.

## Frontend commands and validation

- Install dependencies with `npm install` only when dependencies or the lockfile need changing.
- Start the dev server with `npm run dev`.
- Run the primary build check with `npm run build`.
- Vitest tests have no package script. Run a targeted test with `npx vitest run src/components/test/<test-file>.test.ts`.
- Add or update focused Vitest tests under `src/components/test/` for behavior that is introduced or changed.
- For a frontend change, at minimum run `npm run build`; run the focused test file when test behavior is affected.

## Backend conventions

- Run backend commands from `app/back/`.
- Use Java 25 and Spring Boot 4.1 conventions already declared in `pom.xml`.
- Keep controllers in `src/main/java/.../controller/`, entities in `entity/`, repositories in `repository/`, and logic in `logic/`.
- Follow the package structure under `net.seijishikin.jp.normalize.create` and the existing component-scan configuration.
- Keep JUnit 5 tests under `src/test/java/` and mirror production package paths.
- Do not add hard-coded database credentials or secrets. Use existing environment variables or Spring configuration properties for environment-specific values.
- Preserve the commented two-JAR setup instructions in `pom.xml` unless the task explicitly changes Maven dependency setup.

## Backend commands and validation

- Use the Maven wrapper on Windows: `mvnw.cmd test` or `mvnw.cmd clean test`.
- Run only the relevant test class during focused work, for example `mvnw.cmd -Dtest=TrialAccessControllerTest test`.
- Do not run a destructive Maven clean before dependency JARs are restored if a local build is known to depend on `app/back/lib/*.jar`.
- For backend changes, run the smallest relevant test and then `mvnw.cmd test` if the change affects shared logic or configuration.

## Change discipline

- Before editing, inspect the nearest existing implementation and its tests.
- Make surgical changes; do not refactor unrelated forms, route definitions, CSS, or generated output.
- Add tests for introduced behavior and edge cases, not for constants or framework behavior.
- Update directly related documentation only when commands or public behavior change.
- Surface build, test, and dependency failures clearly; do not hide them with fallback success logic.
