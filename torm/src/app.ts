import 'reflect-metadata';

import { AppDataSource } from './data-source.js';

import { PhoneExample } from './examples/Phone.js';
import { Phone } from './entities/Phone.js';
import { Post } from './entities/Post.js';

await AppDataSource.initialize();

try {
  const postsRepo = AppDataSource.getRepository(Post);
  console.log(await postsRepo.find());
} catch (error: any) {
  const msg = typeof error === 'string' ? error : error.message;
  console.error(`ERROR: ${msg}`);
} finally {
  await AppDataSource.destroy();
}
