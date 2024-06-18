import type { Specification } from '@modules/cars/entities/Specification'
import type { ISpecificationsRepository } from '@modules/cars/repositories/ISpecificationsRepository'

class ListSpecificationsUseCase {
	constructor(private specificationsRepository: ISpecificationsRepository) {}

	async execute(): Promise<Specification[]> {
		const specifications = await this.specificationsRepository.list()

		return specifications
	}
}

export { ListSpecificationsUseCase }
