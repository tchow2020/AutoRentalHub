import type { ICreateCarDTO } from '@modules/cars/dtos/ICreateCarDTO'
import type { ICarsRepository } from '../ICarsRepository'
import { Car } from '@modules/cars/infra/typeorm/entities/Car'
import { Category } from '@modules/cars/infra/typeorm/entities/Category'

class CarsRepositoryInMemory implements ICarsRepository {
	cars: Car[] = []

	async create({
		name,
		description,
		daily_rate,
		license_plate,
		fine_amount,
		brand,
		category_id,
	}: ICreateCarDTO): Promise<void> {
		const cars = new Car()

		Object.assign(cars, {
			name,
			description,
			daily_rate,
			license_plate,
			fine_amount,
			brand,
			category_id,
		})
		this.cars.push(cars)
	}
}

export { CarsRepositoryInMemory }
