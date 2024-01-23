import { Router} from "express";
import { CreateSpecificationController } from "../modules/cars/useCases/createSpecification/CreateSpecificationController";
import listspecificationsController from "../modules/cars/useCases/listSpecification";

const specificationsRoutes = Router();

const createSpecificationController = new CreateSpecificationController();

specificationsRoutes.post("/", createSpecificationController.handle)

specificationsRoutes.get("/", async (request, response) => {
    return await listspecificationsController().handle(request, response);
})

export { specificationsRoutes }