import { Router } from 'express'
import { CreateCategoryController } from '@modules/cars/useCases/createCategory/CreateCategoryController'
import { ListCategoriesController } from '@modules/cars/useCases/listCategories/ListCategoriesController'
import { ImportCategoryController } from '@modules/cars/useCases/importCategory/ImportCategoryController'
import multer from 'multer'
import { ensureAuthenticated } from '@shared/infra/http/middlewares/ensureAuthenticated'

const categoriesRoutes = Router()

const upload = multer({ dest: './tmp' })

const createCategoryController = new CreateCategoryController()
const importCategoryController = new ImportCategoryController()
const listcategoriesController = new ListCategoriesController()

categoriesRoutes.use(ensureAuthenticated)
categoriesRoutes.post('/', createCategoryController.handle)

categoriesRoutes.get('/', listcategoriesController.handle)

categoriesRoutes.post('/import', upload.single('file'), importCategoryController.handle)

export { categoriesRoutes }
