import { Router } from 'express'

import multer from 'multer'

import { CreateUserController } from '../modules/accounts/usecases/createUser/CreateUserController'
import { ensureAuthenticated } from '../middlewares/ensureAuthenticated'
import { UpdateUserAvatarController } from '../modules/accounts/usecases/updateUserAvatar/UpdateUserAvatarController'

import uploadconfig from '../config/upload'

const usersRouters = Router()

const uploadAvatar = multer(uploadconfig.upload('./tmp/avatar'))

const createUserController = new CreateUserController()
const updateUserAvatarController = new UpdateUserAvatarController()

usersRouters.use(ensureAuthenticated)
usersRouters.post('/', createUserController.handle)

usersRouters.patch('/avatar', ensureAuthenticated, uploadAvatar.single('avatar'), updateUserAvatarController.handle)

export { usersRouters }
