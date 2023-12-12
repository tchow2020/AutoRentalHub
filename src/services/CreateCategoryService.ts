import { CategoriesRepository } from "../repositories/CategoriesRepository";

/**
 * [x] - Definir o tipo de retorno
 * [x] - Alterar o retorno de erro
 * [x] - Acessar o repositiorio
*/

interface IRequest {
    name: string;
    description: string;
}

class CreateCategoryService{
    constructor(private categoriesRepository: CategoriesRepository){}

    execute({ description, name}: IRequest): void{

        const categoryAlreadyExists = this.categoriesRepository.findByName(name);

        if (categoryAlreadyExists) {
           throw new Error("Category already exists!" ) ;
        }
      
        this.categoriesRepository.create({ name, description });
       
      
    }
}

export { CreateCategoryService } 