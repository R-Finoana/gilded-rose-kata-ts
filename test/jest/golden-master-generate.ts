import { mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { renderGoldenMaster } from './golden-master-scenarios';

const fixturesDir = join(__dirname, '__fixtures__');
mkdirSync(fixturesDir, { recursive: true });

const target = join(fixturesDir, 'golden-master-3-days.txt');
writeFileSync(target, renderGoldenMaster() + '\n', 'utf8');

console.log(`Golden master written to ${target}`);
