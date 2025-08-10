import {
      createTags,
      deleteTags,
      editTags,
      getAllTags,
} from "../../Controller/tags/tags.controller.js";
import { isAdmin, isAuthenticated } from "../../Middleware/auth.middleware.js";

import { Router } from "express";
const router = Router();

router.route("/").get(isAuthenticated, getAllTags);
router.route("/create").post(isAuthenticated, isAdmin, createTags);
router.route("/:id")
      .put(isAuthenticated, isAdmin, editTags)
      .delete(isAuthenticated, isAdmin, deleteTags);

export default router;
