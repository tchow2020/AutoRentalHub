import { Category } from "../../entities/Category";
import { ICategoriesRepository ,ICreateCategoryDTO } from "../ICategoriesRepository";



class CategoriesRepository implements ICategoriesRepository{
  private categories: Category[];

  private static INSTANCE: CategoriesRepository; 

   private constructor() {
    // O construtor é chamado apenas uma vez
    this.categories = [];
  }

    // Método para obter a instância única
  public static getInstance(): CategoriesRepository{
    // Cria uma instância apenas se ainda não existir
    if(!CategoriesRepository.INSTANCE) {
      CategoriesRepository.INSTANCE = new CategoriesRepository();
    }
    return CategoriesRepository.INSTANCE;
  }

  findbyName(name: string): Category {
    const category = this.categories.find((category) => category.name === name);

    return category;
  }
  create({ description, name }: ICreateCategoryDTO): void {
    const category = new Category();

    Object.assign(category, {
      name,
      description,
      created_at: new Date(),
    });
    console.log(category)
    this.categories.push(category);
  }

  list(): Category[] {
    console.log(this.categories)

    return this.categories;
  }
  getNameOfFirstCategory(): string | undefined {
    const firstCategory = this.categories[0];
    return firstCategory ? firstCategory.name : undefined;
  }
}

export { CategoriesRepository };
