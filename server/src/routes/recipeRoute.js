import { Router } from "express";
import RecipeController from "../controllers/recipeController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const recipeRouter = Router();

recipeRouter.get("/getrecipes", RecipeController.GetRecipes);
recipeRouter.delete("/deleterecipe/:id", RecipeController.DeleteRecipe);
recipeRouter.post("/addrecipe", auth.authUser, admin.checkAdmin, RecipeController.CreateRecipe);

export default recipeRouter;