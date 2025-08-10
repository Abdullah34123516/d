import { Router } from "express";
import getCombinedData from "../../Controller/QueryParams/GetQueryParams.controller.js";


const router = Router();


router.route("/").get(getCombinedData)



export default router;