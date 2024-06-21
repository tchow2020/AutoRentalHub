import { Router } from 'express'

import multer from 'multer'

import uploadconfig from '../../../../config/upload'

import { CreateUserController } from '@modules/accounts/useCases/createUser/CreateUserController'
import { ensureAuthenticated } from '@shared/infra/http/middlewares/ensureAuthenticated'
import { UpdateUserAvatarController } from '@modules/accounts/useCases/updateUserAvatar/UpdateUserAvatarController'

const usersRouters = Router()

const uploadAvatar = multer(uploadconfig.upload('./tmp/avatar'))

const createUserController = new CreateUserController()
const updateUserAvatarController = new UpdateUserAvatarController()

usersRouters.use(ensureAuthenticated)
usersRouters.post('/', createUserController.handle)

usersRouters.patch('/avatar', ensureAuthenticated, uploadAvatar.single('avatar'), updateUserAvatarController.handle)

export { usersRouters }
