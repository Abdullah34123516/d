import { Router } from "express";
import importRecipe from "../../Controller/Recipes/importRecipe.controller.js";
import getRecipe from "../../Controller/Recipes/getRecipe.controller.js";
import getSingleRecipe from "../../Controller/Recipes/getSingleRecipe.controller.js";
import createRecipe from "../../Controller/CustomRecipe/createRecipe.controller.js";
import { upload } from "../../Middleware/multer.middleware.js";
import deleteSingleRecipe from "../../Controller/Recipes/deleteRecipe.controller.js";
import {
      RequestForRecipes,
      SaveRecipeInDB,
} from "../../Controller/Admin/Recipe/AddRecipeViaApi.controller.js";
import { editRecipeController } from "../../Controller/Recipes/editRecipe.controller.js";
import { AllImportRecipeGet } from "../../Controller/Recipes/AllRecipeGet.controller.js";
import { isAdmin, isAuthenticated } from "../../Middleware/auth.middleware.js";
import { generateRecipePdf } from "../../Controller/RecipePFD/recipePdf.controller.js";
import getRecipesUsingQuery from "../../Controller/Recipes/getRecipesUsingQuery.controller.js";
import getRandomRecipes from "../../Controller/Recipes/getRandomRecipes.controller.js";
import getPopularRecipe from "../../Controller/Recipes/getPopularRecipe.controller.js";
import { adminQueryGetRecipe } from "../../Controller/Admin/Recipe/searchRecipe.controller.js";

const router = Router();

// admin routes
router.route("/admin").get(adminQueryGetRecipe);

router.route("/delete/:id").delete(isAuthenticated, deleteSingleRecipe);
router.route("/api-get").get(isAuthenticated, isAdmin, RequestForRecipes);
router.route("/save-recipe").post(isAuthenticated, SaveRecipeInDB);


/**
 * @swagger
 * /recipe:
 *   get:
 *     summary: Get paginated list of recipes
 *     tags: [Recipe]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number (default is 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Number of recipes per page (default is 3)
 *     responses:
 *       200:
 *         description: List of recipes retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Recipe'
 *                 message:
 *                   type: string
 *                   example: Recipes retrieved successfully.
 *       400:
 *         description: Bad request or error during fetching
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   example: Failed to retrieve recipes.
 */
router.route("/").get(getRecipe);


router.route("/import").get(isAuthenticated, AllImportRecipeGet);

/**
 * @swagger
 * /recipe/random:
 *   get:
 *     summary: Get random recipes
 *     tags: [Recipe]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Number of recipes to return (default is 10)
 *       - in: query
 *         name: skip
 *         schema:
 *           type: integer
 *         description: Number of recipes to skip (default is 0)
 *     responses:
 *       200:
 *         description: Random recipes retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Recipe'
 *                 message:
 *                   type: string
 *                   example: Recipes retrieved successfully.
 *       400:
 *         description: Bad request or error fetching random recipes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   example: Failed to retrieve recipes.
 */

router.route("/random").get(getRandomRecipes);


/**
 * @swagger
 * /recipe/popular:
 *   get:
 *     summary: Get top 10 popular recipes
 *     tags: [Recipe]
 *     description: Retrieves the most popular recipes sorted by likes and views.
 *     responses:
 *       200:
 *         description: Popular recipes retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Recipe'
 *                 message:
 *                   type: string
 *                   example: Popular recipes retrieved successfully.
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 500
 *                 message:
 *                   type: string
 *                   example: Internal Server Error
 */

router.route("/popular").get(getPopularRecipe);
router.route("/import").post(isAuthenticated, importRecipe);
router.route("/edit/:id").put(
      isAuthenticated,
      upload.fields([
            {
                  name: "otherImages",
                  maxCount: 5,
            },
            {
                  name: "thumbnail",
                  maxCount: 1,
            },
            { name: "instructionImages", maxCount: 1000 }, // Added instructionImages field
      ]),
      editRecipeController
);

router.route("/edit/:id").put(
      isAuthenticated,
      upload.fields([
            {
                  name: "otherImages",
                  maxCount: 5,
            },
            {
                  name: "thumbnail",
                  maxCount: 1,
            },
            { name: "instructionImages", maxCount: 100 }, // Added instructionImages field
      ]),
      editRecipeController
);
router.route("/edit/:id").put(
      isAuthenticated,
      upload.fields([
            {
                  name: "otherImages",
                  maxCount: 5,
            },
            {
                  name: "thumbnail",
                  maxCount: 1,
            },
            { name: "instructionImages", maxCount: 100 }, // Added instructionImages field
      ]),
      editRecipeController
);

// custom recipe routes
router.route("/custom").post(
      isAuthenticated,
      upload.fields([
            { name: "otherImages", maxCount: 5 },
            { name: "thumbnail", maxCount: 1 },
            { name: "instructionImages", maxCount: 100 }, // Added instructionImages field
      ]),
      createRecipe
);

router.route("/:id").get(getSingleRecipe);
router.route("/pdf").post(generateRecipePdf);
router.route("/search/query").get(getRecipesUsingQuery);

export default router;
