import 'reflect-metadata'
import express from 'express'

import { categoriesRoutes } from './categories.routes'
import { specificationsRoutes } from './specification.routes'
import { usersRouters } from './users.routes'

import swaggerUi from 'swagger-ui-express'
import swaggerFile from '../swagger.json'

import '../shared/container'
import { authenticateRoutes } from './authenticate.routes'

const app = express()

app.use(express.json())

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile))

app.use('/categories', categoriesRoutes)
app.use('/specifications', specificationsRoutes)
app.use('/users', usersRouters)
app.use(authenticateRoutes)

export { app }
