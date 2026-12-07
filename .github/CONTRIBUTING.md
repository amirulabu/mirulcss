# Contributing

Mirul CSS is a small fork. Keep changes focused and easy to review.

## Ground rules

- The source is `css/mirul.css`. Edit that file, not the generated
  `css/mirul.min.css`.
- Use modern CSS directly. Do not add a preprocessor.
- Prefer element selectors and semantic HTML. Add a class only when there is no
  honest element for the job.
- Keep specificity low with `:where()`.
- Use existing tokens instead of hard-coded colors and spacing.
- Test in light, dark, and reading mode, at narrow and wide widths.

## Before opening a change

```sh
npm install
npm run build
npm run dev
```

Then check the three example pages:

- <http://localhost:4173/examples/>
- <http://localhost:4173/examples/kitchen-sink.html>
- <http://localhost:4173/examples/reading.html>

Include the manual checks you ran in the pull request description.

## Commit style

Conventional commits: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`. Keep each
commit to one logical change.
