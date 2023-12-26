import { Router, request, response } from "express";
import { createSpecificationController } from "../modules/cars/useCases/createSpecification";
// import { ISpecificationsRepository } from "../modules/cars/repositories/ISpecificationsRepository";

const specificationsRoutes = Router();

specificationsRoutes.post("/", (request, response) => {
   return createSpecificationController.handle(request, response);
})

// specificationsRoutes.get("/", (request, response) => {
//     const specifications = ISpecificationsRepository;

//     return response.json(specifications).status(200).send();
// })

export { specificationsRoutes }