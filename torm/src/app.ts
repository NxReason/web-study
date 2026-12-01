import 'reflect-metadata';

import { AppDataSource } from './data-source.js';
import { MainSub } from './examples/MainSub.js';

await AppDataSource.initialize();

try {
  const ex = new MainSub();
  await ex.clear();
  await ex.createDefault(3);
  const mains = await ex.readAll();
  console.log(mains);

  console.log(await ex.readMainWithCounts());
} catch (error: any) {
  const msg = typeof error === 'string' ? error : error.message;
  console.error(`ERROR: ${msg}`);
} finally {
  await AppDataSource.destroy();
}
