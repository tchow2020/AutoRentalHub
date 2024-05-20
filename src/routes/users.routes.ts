import { Router } from 'express'
import { CreateUserController } from '../modules/accounts/usecases/createUser/CreateUserController'
import { ensureAuthenticated } from '../middlewares/ensureAuthenticated'

const usersRouters = Router()

const createUserController = new CreateUserController()

usersRouters.use(ensureAuthenticated)
usersRouters.post('/', createUserController.handle)

export { usersRouters }
