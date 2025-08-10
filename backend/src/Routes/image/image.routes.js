import { Router } from "express";
import { upload } from "../../Middleware/multer.middleware.js";
import { isAuthenticated } from "../../Middleware/auth.middleware.js";
import { ImageUploadController } from "../../Controller/ImageUpload/Image.controller.js";


const router = Router();

router.route("/upload").post(
      isAuthenticated,
      upload.single("image"),
      ImageUploadController
);


export default router;