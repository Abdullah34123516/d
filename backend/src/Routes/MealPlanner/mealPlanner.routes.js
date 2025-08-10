// mealPlanner.routes.js
import { Router } from "express";
import createMealPlanner from "../../Controller/MealPlanner/CreateMealPlanner.controller.js";
import { isAuthenticated } from "../../Middleware/auth.middleware.js";
import getMealPlanner from "../../Controller/MealPlanner/getMealPlanner.controller.js";
import deleteMealPlanner from "../../Controller/MealPlanner/DeleteMealPlanner.controller.js";
import { getMealNutritions, getMealNutritionsCurrentWeek } from "../../Controller/MealPlanner/MealNutritions.controller.js";

const router = Router();

router.route("/week").get(isAuthenticated, getMealNutritionsCurrentWeek);
router.route("/month").get(isAuthenticated, getMealNutritions);
router.route("/:date").get(isAuthenticated, getMealPlanner);
router.route("/create").post(isAuthenticated, createMealPlanner);
router.route("/delete/:date").delete(isAuthenticated, deleteMealPlanner);

export default router;
