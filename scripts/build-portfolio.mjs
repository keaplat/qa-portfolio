import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const dataPath = path.resolve(process.cwd(), 'data/projects.json');
const projects = JSON.parse(readFileSync(dataPath, 'utf-8'));

const cards = projects
  .map((project) => {
    const stack = project.stack.map((item) => `<span class="pill">${item}</span>`).join('');

    return `
      <article class="card">
        <p class="label">${project.focus}</p>
        <h2><a href="${project.url}">${project.name}</a></h2>
        <p>${project.summary}</p>
        <div class="stack">${stack}</div>
      </article>
    `;
  })
  .join('\n');

const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>QA Portfolio</title>
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    <main class="layout">
      <section class="hero">
        <p class="eyebrow">QA Automation Portfolio</p>
        <h1>Automation work that covers UI, API, integration and AI-QA.</h1>
        <p class="intro">
          This portfolio is organized as a small engineering system rather than a collection of shallow examples.
        </p>
      </section>
      <section class="grid">
        ${cards}
      </section>
    </main>
  </body>
</html>`;

writeFileSync(path.resolve(process.cwd(), 'index.html'), html);
console.log('Portfolio page generated.');
