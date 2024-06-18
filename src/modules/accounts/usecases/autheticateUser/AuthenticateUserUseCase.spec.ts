import { AppError } from '@errors/AppError'
import type { ICreateUserDTO } from '@modules/accounts/dtos/ICreateUserDTO'
import { UsersRepositoryInMemory } from '@modules/accounts/repositories/implementations/In-memory/UsersRepositoryInMemory'
import { CreateUserUseCase } from '@modules/accounts/useCases/createUser/CreateUserUseCase'
import { AuthenticateUserUseCase } from '@modules/accounts/useCases/autheticateUser/AuthenticateUserUseCase'

let authenticateUserUseCase: AuthenticateUserUseCase
let usersRepositoryInMemory: UsersRepositoryInMemory
let createUserUseCase: CreateUserUseCase

describe('Authenticate User', () => {
	beforeEach(() => {
		usersRepositoryInMemory = new UsersRepositoryInMemory()
		authenticateUserUseCase = new AuthenticateUserUseCase(usersRepositoryInMemory)
		createUserUseCase = new CreateUserUseCase(usersRepositoryInMemory)
	})

	it('Shoud be able to authenticate an user', async () => {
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

	it('Shoud not be able to authenticate an noneexistent user', () => {
		expect(async () => {
			await authenticateUserUseCase.execute({
				email: 'false@email.com',
				password: '1234',
			})
		}).rejects.toBeInstanceOf(AppError)
	})

	it('Shoud not be able to authenticate with incorrect password', () => {
		expect(async () => {
			const user: ICreateUserDTO = {
				driver_license: '9999',
				email: 'user@user.com',
				password: '1234',
				name: 'User test error',
			}
			await createUserUseCase.execute(user)

			await authenticateUserUseCase.execute({
				email: user.email,
				password: 'IncorrectPassword',
			})
		}).rejects.toBeInstanceOf(AppError)
	})
})
