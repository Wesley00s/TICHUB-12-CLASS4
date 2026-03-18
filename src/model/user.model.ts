import { UserRole } from './user-role.enum'

export class UserModel {
  constructor(
    public id: number,
    public username: string,
    public email: string,
    public role: UserRole,
  ) {}
}
