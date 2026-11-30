import { IsNull, type Repository } from 'typeorm';
import { Phone, State } from '../entities/Phone.js';
import { AppDataSource } from '../data-source.js';

export class PhoneExample {
  constructor(
    private repo: Repository<Phone> = AppDataSource.getRepository(Phone),
  ) {}

  public findAll(): Promise<Phone[]> {
    return this.repo.find();
  }

  public async create(name: string) {
    const phone = new Phone();
    phone.name = name;
    await this.repo.save(phone);
  }

  public async createDefault() {
    const phone = new Phone();
    phone.name = 'Fake';
    phone.state = State.USED;
    phone.apps = ['Subway Surfers', 'Fruit Ninja', 'Telegram'];
    await this.repo.save(phone);
  }

  public async findByName(name?: string): Promise<Phone[]> {
    return this.repo.findBy({ name });
  }

  public async findByRating(rating: number | null): Promise<Phone[]> {
    const value = rating === null ? IsNull() : rating;
    return this.repo.findBy({ rating: value });
  }
}
