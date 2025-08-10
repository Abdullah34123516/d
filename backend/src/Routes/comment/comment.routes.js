import { Router } from "express";
const router = Router();

import { isAuthenticated } from "../../Middleware/auth.middleware.js";
import { createComment } from "../../Controller/comment/createComment.controller.js";
import likedComment from "../../Controller/comment/likedComment.controller.js";
import editComment from "../../Controller/comment/editComment.controller.js";
import deleteComment from "../../Controller/comment/deleteComment.controller.js";
import { getComments } from "../../Controller/comment/getComments.controller.js";



router.route("/create").post(isAuthenticated, createComment);
router.route("/like/:id").post(isAuthenticated, likedComment)
router.route("/edit/:id").put(isAuthenticated, editComment)
router.route("/delete/:id").delete(isAuthenticated, deleteComment)

router.route("/:recipeId").get(isAuthenticated, getComments)


export default router;