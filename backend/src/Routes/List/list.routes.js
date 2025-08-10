import { Router } from "express";
import { isAuthenticated } from "../../Middleware/auth.middleware.js";
import getList from "../../Controller/List/getList.controller.js";
import createList from "../../Controller/List/createList.controller.js";
import updateList from "../../Controller/List/updateList.controller.js";
import removeList from "../../Controller/List/removeList.controller.js";
import getSingleList from "../../Controller/List/getSingleList.controller.js";
import generateListPDF from "../../Controller/List/generateListPDF.controller.js";


const router = Router();

router.route("/").get(isAuthenticated, getList)
router.route("/:listID").get(isAuthenticated, getSingleList)
router.route("/create").post(isAuthenticated, createList)
router.route("/update/:listID").put(isAuthenticated, updateList)
router.route("/delete/:listID").delete(isAuthenticated, removeList)

router.route("/pdf").post(generateListPDF);





export default router;