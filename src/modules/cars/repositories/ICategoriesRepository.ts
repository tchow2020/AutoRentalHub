import type { Category } from '@modules/cars/infra/typeorm/entities/Category'

// DTO => Data transfer object
interface ICreateCategoryDTO {
	name: string
	description: string
}

interface ICategoriesRepository {
	findbyName(name: string): Promise<Category>
	list(): Promise<Category[]>
	create({ name, description }: ICreateCategoryDTO): Promise<void>
}

export type { ICategoriesRepository, ICreateCategoryDTO }
