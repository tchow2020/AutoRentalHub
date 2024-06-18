import { parse as csvParse } from "csv-parse";
// biome-ignore lint/style/useNodejsImportProtocol: <explanation>
import fs from "fs";
import type { ICategoriesRepository } from "@modules/cars/repositories/ICategoriesRepository";
import { inject, injectable } from "tsyringe";

interface IImportCategory {
    name: string;
    description: string;
}

@injectable()
class ImportCategoryUseCase {
    constructor(
        @inject("CategoriesRepository")
        private categoriesRepository: ICategoriesRepository) {} 

    loadcategories(file: Express.Multer.File): Promise<IImportCategory[]> {
        return new Promise((resolve, reject) => {
            const stream = fs.createReadStream(file.path);  /*Faz a leitura do arquivo.*/
            const categories: IImportCategory[] = [];
    
            const parseFile = csvParse()
    
            stream.pipe(parseFile) /*Pega o pedaço lido do arquivo dentro da pasta "tmp" e passa dentro do parsefile*/
    
            parseFile.on("data", async (line)  => {
               const [name, description] = line;
               categories.push({ name, description });
            })
            .on("end", () => {
                fs.promises.unlink(file.path);
                resolve(categories);
            })
            .on("error", (err) => {
                reject(err);
            })
        })
    }

    // Recebe o arquivo vindo de dentro do controller.
    async execute(file: Express.Multer.File): Promise<void> {
        const categories = await this.loadcategories(file);

        categories.map( async category => {
            
            const { name, description} = category;

            const existCategory = await this.categoriesRepository.findbyName(name);

            if(!existCategory) {
                await this.categoriesRepository.create( {
                    name,
                    description,
                });
            }
        })
    }
    
}

export { ImportCategoryUseCase }