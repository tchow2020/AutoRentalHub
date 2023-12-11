import { CategoriesRepository } from "../repositories/CategoriesRepository";

interface IRequest {
        name: string;
        description: string;
}

/**
 * [] - Definir o tipo de retorno
 * [x] - Alterar o retorno de erro
 * [] - Acessar o repositiorio
 * [] - Retornar algo
*/

class CreateCategoryService{
    execute({ description, name}: IRequest){
        const categoriesRepository = new CategoriesRepository();
        const categoryAlreadyExists = categoriesRepository.findByName(name);

        if (categoryAlreadyExists) {
           throw new Error("Category already exists!" ) ;
        }
      
        categoriesRepository.create({ name, description });
       
      
    }
}

export { CreateCategoryService } 