# Code à Cuisine

Code à Cuisine is an Angular project for people who want to cook with what they already have.
The planned app will suggest three recipes based on available ingredients, serving size, cooking
time and dietary preferences. A public cookbook will let people revisit generated recipes.

**Current status.** The [home page](src/app/features/home/home.html) adapts to phones, tablets
and desktops. At 1440 CSS pixels and above, the hero shows five dishes instead of three.
Both buttons preview their visual states.
Navigation, recipe generation with n8n and storage in Supabase are planned. Local development
requires no API keys.

The hero uses local [Ubuntu and Quicksand fonts](public/assets/fonts) from Fontsource.
The hero displays the cream brand symbol. The green version serves as the favicon.
The wordmark uses Quicksand Bold until the original typeface or complete logo is available.

## Page layout

Keep the background on the full-width page host or section. Use `class="page-content"`
on the inner container that groups text, actions and illustrations. This utility in
[styles.scss](src/styles.scss) centers the content with equal outer margins and includes
padding in its maximum width. Apply it once per full-width section on every new page.

The [shared layout variable](src/styles/_layout.scss) sets the 1440 px maximum width
and the widescreen breakpoint. Keep page-specific image cropping in the component.

## Run locally

The project has been tested with Node.js 24.18.0 and npm 11.16.0.
The Angular CLI is installed locally with the project dependencies.

```sh
git clone https://github.com/IgorBoger/Code-a-Cuisine.git
cd Code-a-Cuisine
npm ci
npm start
```

The development server opens [localhost:4200](http://localhost:4200/) in your browser.
Changes to the source files trigger a reload. Stop the server with Ctrl+C.

## Check your work

Run `npm run check` before committing. It stops at the first failing step.
Use the individual commands below to investigate a failure.

| Command                | Purpose                                                               |
| ---------------------- | --------------------------------------------------------------------- |
| `npm run format:check` | Check formatting with Prettier without writing files.                 |
| `npm run lint`         | Check TypeScript and Angular templates in `src/` with ESLint.         |
| `npm run check:lines`  | Check file lengths, including SCSS, SQL and documentation.            |
| `npm run typecheck`    | Type-check the application and its tests without emitting JavaScript. |
| `npm run test:ci`      | Run the Angular unit tests once with Vitest.                          |
| `npm run build`        | Compile the production application into `dist/code-a-cuisine/`.       |

Use `npm run format` to apply Prettier fixes, or `npm test` to rerun tests while editing.

## Code conventions

- Keep TypeScript functions and callbacks within 14 lines. Document their purpose with JSDoc.
- Keep hand-written files within 400 lines. Both limits include blank lines and comments.
  A JSDoc block above a function counts towards the file limit only.
- Keep component templates and SCSS alongside their TypeScript files. Use the `app-` prefix
  and kebab-case for component selectors, for example `app-recipe-card`.

## Where to start

- [Application entry point](src/main.ts) starts the root component.
- [Root template](src/app/app.html) contains the router outlet.
- [Routes](src/app/app.routes.ts) map URLs to pages.
- [Root component tests](src/app/app.spec.ts) verify the app and its router outlet.
- [ESLint configuration](eslint.config.js) and [file length check](scripts/check-lines.mjs)
  define the automated code rules.
