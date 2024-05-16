import type { ICreateUserDTO } from '../dtos/ICreateUserDTO'
import type { User } from '../entities/User'

interface IUsersRepository {
	create(data: ICreateUserDTO): Promise<void>
	findByEmail(email: string): Promise<User>
	findById(id: string): Promise<User>
}

export type { IUsersRepository }
