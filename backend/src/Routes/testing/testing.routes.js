import { Router } from "express";
import fetch from "node-fetch";
import { asyncHandler } from "../../Utils/asyncHandler.js";

const router = Router();

const testingControler = asyncHandler(async (req, res, next) => {
      const response = await fetch(
            "https://api.spoonacular.com/recipes/random?apiKey=8d6f9b72c20f412e9d0b56b15a72b490&number=20"
      );

      const data = await response.json();
      res.status(200).json(data);
});

router.get("/", testingControler);

export default router;
