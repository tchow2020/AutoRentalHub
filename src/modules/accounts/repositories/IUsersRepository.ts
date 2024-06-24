import type { ICreateUserDTO } from '@modules/accounts/dtos/ICreateUserDTO'
import type { User } from '@modules/accounts/infra/typeorm/entities/User'

interface IUsersRepository {
	create(data: ICreateUserDTO): Promise<void>
	findByEmail(email: string): Promise<User>
	findById(id: string): Promise<User>
}

export type { IUsersRepository }
