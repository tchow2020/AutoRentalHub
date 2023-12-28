import fs from "fs";
import { parse as csvParse } from "csv-parse";


class ImportCategoryUseCase {
    // Recebe o arquivo vindo de dentro do controller.
    execute(file: Express.Multer.File): void{ 
        console.log(file)

        const stream = fs.createReadStream(file.path);  /*Faz a leitura do arquivo.*/

        const parseFile = csvParse()

        stream.pipe(parseFile) /*Faz a leitura dos pedaços partidos do arquivo dentro da pasta tmp*/

        parseFile.on("data", async (line)  => {
            console.log(line)
        })
    }
}

export { ImportCategoryUseCase }