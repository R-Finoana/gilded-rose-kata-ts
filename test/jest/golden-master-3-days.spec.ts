import { readFileSync } from 'fs';
import { join } from 'path';
import { renderGoldenMaster } from './golden-master-scenarios';

describe('Gilded Rose - golden master sur 3 jours', () => {
  it('correspond a la reference generee depuis le code d origine', () => {
    const reference = readFileSync(
      join(__dirname, '__fixtures__', 'golden-master-3-days.txt'),
      'utf8',
    );

    expect(renderGoldenMaster() + '\n').toBe(reference);
  });
});
