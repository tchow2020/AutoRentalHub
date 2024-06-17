import { compare } from "bcryptjs"
import { sign } from "jsonwebtoken"
import { inject, injectable } from "tsyringe"

import { AppError } from "../../../../erros/AppError"
import type { IUsersRepository } from "../../repositories/IUsersRepository"


interface IRequest {
	email: string
	password: string
}

interface IResponse {
    user: {
        name: string,
        email: string
    },
    token: string
}

@injectable()
class AuthenticateUserUseCase {
    constructor(
        @inject("UsersRepository")
        private usersRepository: IUsersRepository
    ) {}

	async execute({ email, password }: IRequest): Promise<IResponse> {
        const user = await this.usersRepository.findByEmail(email)

        if (!user) {
            throw new AppError("User not found!", 404)
        }

        if(!user) {
            throw new AppError("Email of password incorrect!")
        }

        const passwordMatch = await compare(password, user.password)

        if(!passwordMatch) {
            throw new AppError("Email of password incorrect!");
        }

        const token = sign({}, "54866da31e062e8e6019513b26adf9de", {
            subject: user.id,
            expiresIn: "1d"
        });

        const tokenReturn: IResponse = {
            user:{
                name: user.name,
                email: user.email
            },
            token
        }

        return tokenReturn
    }
}

export { AuthenticateUserUseCase }
