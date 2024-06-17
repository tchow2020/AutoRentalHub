import type { ICreateUserDTO } from '../../dtos/ICreateUserDTO'
import { UsersRepositoryInMemory } from '../../repositories/implementations/In-memory/UsersRepositoryInMemory'
import { CreateUserUseCase } from '../createUser/CreateUserUseCase'
import { AuthenticateUserUseCase } from './AuthenticateUserUseCase'

let authenticateUserUseCase: AuthenticateUserUseCase
let usersRepositoryInMemory: UsersRepositoryInMemory
let createUserUseCase: CreateUserUseCase

describe('Authenticate User', () => {
	beforeEach(() => {
		usersRepositoryInMemory = new UsersRepositoryInMemory()
		authenticateUserUseCase = new AuthenticateUserUseCase(usersRepositoryInMemory)
		createUserUseCase = new CreateUserUseCase(usersRepositoryInMemory)
	})

	it('Shout be able to authenticate an user', async () => {
		const user: ICreateUserDTO = {
			driver_license: '00123',
			email: 'lgmdsTest@Test.com',
			password: '1234',
			name: 'User Test',
		}
		await createUserUseCase.execute(user)

		const result = await authenticateUserUseCase.execute({
			email: user.email,
			password: user.password,
		})

		expect(result).toHaveProperty('token')
	})
})
