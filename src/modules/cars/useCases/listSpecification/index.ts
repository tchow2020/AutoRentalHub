import { SpecificationsRepository } from '@modules/cars/repositories/implementations/SpecificationsRepository'
import { ListSpecificationsUseCase } from '@modules/cars/useCases/listSpecification/ListSpecificationUseCase'
import { ListSpecificationsController } from '@modules/cars/useCases/listSpecification/ListSpecificationController'

export default (): ListSpecificationsController => {
	const specificationsRepository = new SpecificationsRepository()
	const listspecificationsUseCase = new ListSpecificationsUseCase(specificationsRepository)
	const listspecificationsController = new ListSpecificationsController(listspecificationsUseCase)

	return listspecificationsController
}
