import { Request, Response } from "express";
import { ListSpecificationsUseCase } from "./ListSpecificationUseCase"

class ListSpecificationsController {
     constructor(private listSpecificationUseCase: ListSpecificationsUseCase){}

     async handle(request: Request, response: Response): Promise<Response>{
        const all = await this.listSpecificationUseCase.execute();

        return response.json(all).status(200).send();
     }
}

export { ListSpecificationsController };