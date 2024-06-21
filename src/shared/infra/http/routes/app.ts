import 'reflect-metadata'
import express, { type Request, type Response, type NextFunction } from 'express'
import '@shared/infra/typeorm'

import 'express-async-errors'

import { categoriesRoutes } from '@shared/infra/http/routes/categories.routes'
import { specificationsRoutes } from '@shared/infra/http/routes/specification.routes'
import { usersRouters } from '@shared/infra/http/routes/users.routes'

import swaggerUi from 'swagger-ui-express'
import swaggerFile from '../../../../swagger.json'

import '@shared/container'
import { authenticateRoutes } from '@shared/infra/http/routes/authenticate.routes'
import { AppError } from '@shared/errors/AppError'

const app = express()

app.use(express.json())

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile))

app.use('/categories', categoriesRoutes)
app.use('/specifications', specificationsRoutes)
app.use('/users', usersRouters)
app.use(authenticateRoutes)

app.use((err: Error, request: Request, response: Response, next: NextFunction) => {
	if (err instanceof AppError) {
		return response.status(err.statusCode).json({
			message: err.message,
		})
	}

	return response.status(500).json({
		status: 'error',
		message: `Internal server error - ${err.message}`,
	})
})

export { app }
