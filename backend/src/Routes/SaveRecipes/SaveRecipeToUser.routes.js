import { Router } from "express";
import { isAuthenticated } from "../../Middleware/auth.middleware.js";
import { getSavedRecipes, saveRecipeToUser, unsaveRecipeToUser } from "../../Controller/User/savedRecipeToUser.controller.js";


const router = Router();

router.route("/save/:id").post(isAuthenticated, saveRecipeToUser);
router.route("/unsave/:id").post(isAuthenticated, unsaveRecipeToUser);
router.route("/").get(isAuthenticated, getSavedRecipes)




export default router;