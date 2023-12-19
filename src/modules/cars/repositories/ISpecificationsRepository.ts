import { Specification } from "../models/Specification";
import { ICreateCategoryDTO } from "./ICategoriesRepository"

interface ICreateSpecificationDTO {
    name: string;
    description: string;
}

interface ISpecificationsRepository {
    create({ name, description}: ICreateSpecificationDTO): void;
    list(): Specification[];
    findByName(name: string): Specification;
    
}

export { ISpecificationsRepository, ICreateSpecificationDTO };