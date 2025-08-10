import { Router } from "express";
const router = Router();

import { upload } from "../../Middleware/multer.middleware.js";

import { createCategory } from "../../Controller/category/createCategory.controller.js";
import { getAllCategory, totalCategories } from "../../Controller/category/getAllCategories.controller.js";
import { editCategory } from "../../Controller/category/editCategory.controller.js";
import { deleteCategory } from "../../Controller/category/deleteCategory.controller.js";
import { getSingleCategory } from "../../Controller/category/getSingleCategory.controller.js";
import getTopCategory from "../../Controller/category/getTopCategory.controller.js";

router.route("/label/:type").get(getAllCategory);
router.route("/").get(totalCategories);

router.route("/label/:type/:id")
      .get(getSingleCategory)
      .put(upload.single("image"), editCategory);

router.route("/popular").get(getTopCategory);
router.route("/create").post(upload.single("image"), createCategory);


export default router;
