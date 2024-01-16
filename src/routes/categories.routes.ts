import { Router } from "express";
import createCategoryController from "../modules/cars/useCases/createCategory";
import { listCategoriesController } from "../modules/cars/useCases/listCategories";
import { importCategoryController } from "../modules/cars/useCases/importCategory";
import multer from "multer";

const categoriesRoutes = Router();

const upload = multer({ dest: './tmp'  })

categoriesRoutes.post("/", async (request, response) => {
  return await createCategoryController().handle(request, response)
});

categoriesRoutes.get("/", (request, response) => {
  console.log(request.headers['x-forwarded-for'] || request.connection.remoteAddress)
  return listCategoriesController.handle(request, response)
});

categoriesRoutes.post("/import", upload.single("file"), (request, response) => {
  return importCategoryController.handle(request, response);
})

export { categoriesRoutes };
