import { SpecificationsRepository } from "../../repositories/implementations/SpecificationsRepository";
import { ListSpecificationsUseCase } from "./ListSpecificationUseCase";
import { ListSpecificationsController } from "./ListSpecificationController";


export default(): ListSpecificationsController => {
    const specificationsRepository = new SpecificationsRepository();
    const listspecificationsUseCase = new ListSpecificationsUseCase(specificationsRepository);
    const listspecificationsController = new ListSpecificationsController(listspecificationsUseCase)

    return listspecificationsController
}