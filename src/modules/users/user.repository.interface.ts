export interface UserEntity {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserCredentialEntity extends UserEntity {
  password: string;
}

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
}

export interface UpdateUserData {
  name?: string;
  email?: string;
}

export interface UserRepository {
  findById(id: number): Promise<UserEntity | null>;

  findByEmail(email: string): Promise<UserEntity | null>;

  findByEmailWithPassword(
    email: string
  ): Promise<UserCredentialEntity | null>;

  create(data: CreateUserData): Promise<UserEntity>;

  update(
    id: number,
    data: UpdateUserData
  ): Promise<UserEntity | null>;
}
