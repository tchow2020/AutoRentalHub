import { Router } from "express";
import { CreateCategoryController } from "../modules/cars/useCases/createCategory/CreateCategoryController"; 
import listCategoriesController  from "../modules/cars/useCases/listCategories";
import importCategoryController from "../modules/cars/useCases/importCategory";
import multer from "multer";

const categoriesRoutes = Router();

const upload = multer({ dest: './tmp'  })

const createCategoryController = new CreateCategoryController();

categoriesRoutes.post("/", createCategoryController.handle);

categoriesRoutes.get("/", async (request, response) => {
  return await listCategoriesController().handle(request, response)
});

categoriesRoutes.post("/import", upload.single("file"), async (request, response) => {
  return await importCategoryController().handle(request, response);
})

export { categoriesRoutes };
