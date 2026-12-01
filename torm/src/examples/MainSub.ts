import { AppDataSource } from '../data-source.js';
import { MainEntity } from '../entities/Main.js';
import { SubEntity } from '../entities/Sub.js';

export class MainSub {
  constructor(
    private readonly mainRepo = AppDataSource.getRepository(MainEntity),
    private readonly subRepo = AppDataSource.getRepository(SubEntity),
  ) {}

  public async readAll() {
    return this.mainRepo.find({
      relations: { subs: true },
    });
  }

  public async readMainWithCounts() {
    const query = this.mainRepo
      .createQueryBuilder('main')
      .leftJoin('main.subs', 'sub')
      // .select('main.id', 'id')
      // .addSelect('main.name', 'name')
      .select('main.id, main.name')
      .addSelect('COUNT(sub.id)::integer', 'subsCount')
      .groupBy('main.id, main.name');
    // .groupBy('main.id')
    // .addGroupBy('main.name');
    // .where('main.name = :entityName', { entityName: 'Main1' });

    console.log(query.getQueryAndParameters());

    return query.getRawMany();
  }

  public async readAllQuery() {
    return this.mainRepo
      .createQueryBuilder('main')
      .leftJoinAndSelect('main.subs', 'subs')
      .getMany();
  }

  public async getSubCount() {
    return await this.subRepo.count();
  }

  public async getMainCount() {
    return await this.mainRepo.count();
  }

  public async createDefault(
    count: number = 1,
    mainName: string = 'Main',
    subName: string = 'Sub',
  ) {
    for (let i = 0; i < count; i++) {
      const main = new MainEntity();
      main.name = `${mainName}${i + 1}`;

      const subCounter = i * 2;
      const sub1 = new SubEntity();
      sub1.name = `${subName}${subCounter + 1}`;

      const sub2 = new SubEntity();
      sub2.name = `${subName}${subCounter + 2}`;

      main.subs = [sub1, sub2];

      await this.mainRepo.save(main);
    }
  }

  public async preload(mainEntity: { id?: number; name: string }) {
    const main = await this.mainRepo.preload(mainEntity);
    console.log('preloaded:', main);
  }

  public async removeMainById(id: number) {
    const main = await this.mainRepo.findOne({
      where: { id },
      relations: { subs: true },
    });

    if (!main) {
      console.log(`[Warn] Nothing was deleted. Main with id ${id} not found`);
      return;
    }

    await AppDataSource.manager.remove(main);
  }

  public async clear() {
    await this.subRepo.deleteAll();
    await this.mainRepo.deleteAll();
  }
}
