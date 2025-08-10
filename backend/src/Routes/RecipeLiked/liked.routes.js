import { Router } from "express"
import handleLikedRecipe from "../../Controller/LikedRecipe/handleLikedRecipe.controller.js";
import { isAuthenticated } from "../../Middleware/auth.middleware.js";
import getUserLikedRecipes from "../../Controller/LikedRecipe/getUserLikedRecipes.controller.js";


const router = Router();


router.route("/:recipeId").post(isAuthenticated, handleLikedRecipe);
router.route("/").get(isAuthenticated, getUserLikedRecipes);


export default router;