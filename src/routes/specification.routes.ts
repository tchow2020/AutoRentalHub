import { Router} from "express";
import createSpecificationController from "../modules/cars/useCases/createSpecification";


const specificationsRoutes = Router();

specificationsRoutes.post("/", async (request, response) => {
   return await createSpecificationController().handle(request, response);
})

specificationsRoutes.get("/", async (request, response) => {
    return await 
})

export { specificationsRoutes }