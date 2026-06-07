import { readFileSync } from 'node:fs';
import path from 'node:path';

const filePath = path.resolve(process.cwd(), 'data/projects.json');
const projects = JSON.parse(readFileSync(filePath, 'utf-8'));

if (!Array.isArray(projects) || projects.length < 4) {
  throw new Error('Portfolio must define at least four repositories.');
}

for (const project of projects) {
  for (const key of ['name', 'url', 'focus', 'summary']) {
    if (typeof project[key] !== 'string' || project[key].trim().length === 0) {
      throw new Error(`Project ${project.name ?? '<unknown>'} is missing required field: ${key}`);
    }
  }

  if (!Array.isArray(project.stack) || project.stack.length < 2) {
    throw new Error(`Project ${project.name} must declare at least two stack items.`);
  }

  if (!project.url.startsWith('https://github.com/')) {
    throw new Error(`Project ${project.name} must point to a GitHub repository URL.`);
  }
}

console.log(`Validated ${projects.length} portfolio entries.`);
