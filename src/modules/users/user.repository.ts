import User from "./user.model";
import {
  UserEntity,
  UserCredentialEntity,
  UserRepository as UserRepositoryInterface,
  CreateUserData,
  UpdateUserData,
} from "./user.repository.interface";

class UserRepository implements UserRepositoryInterface {
  private toEntity(user: User): UserEntity {
    const { id, name, email, createdAt, updatedAt } =
      user.get({ plain: true });

    return {
      id,
      name,
      email,
      createdAt,
      updatedAt,
    };
  }

  async findById(id: number): Promise<UserEntity | null> {
    const user = await User.findByPk(id);

    return user ? this.toEntity(user) : null;
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const user = await User.findOne({
      where: { email },
    });

    return user ? this.toEntity(user) : null;
  }

  async findByEmailWithPassword(
    email: string
  ): Promise<UserCredentialEntity | null> {
    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return null;
    }

    return {
      ...this.toEntity(user),
      password: user.password,
    };
  }

  async create(data: CreateUserData): Promise<UserEntity> {
    const user = await User.create(data);

    return this.toEntity(user);
  }

  async update(
    id: number,
    data: UpdateUserData
  ): Promise<UserEntity | null> {
    const user = await User.findByPk(id);

    if (!user) {
      return null;
    }

    await user.update(data);

    return this.toEntity(user);
  }
}

export default new UserRepository();