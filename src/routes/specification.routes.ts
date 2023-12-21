import { Router, request, response } from "express";
import { createSpecificationController } from "../modules/cars/useCases/createSpecification";


const specificationsRoutes = Router();

specificationsRoutes.post("/", (request, response) => {
   return createSpecificationController.handle(request, response);
})

// specificationsRoutes.get("/", (request, response) => {
//     const specifications = specificationsRepository.list();

//     return response.json(specifications).status(200).send();
// })

export { specificationsRoutes }