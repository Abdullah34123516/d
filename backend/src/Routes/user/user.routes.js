import { Router } from "express";
import passport from "../../Configs/passport.js";
import { registerUser, updateGenderAndAge, updateOtherDataToCalCalories } from "../../Controller/User/signup.controller.js";
import loginUser from "../../Controller/User/loginUser.controller.js";
import logoutUser from "../../Controller/User/logout.controller.js";
import { SendOtpForForgottenUserEmail } from "../../Controller/User/GetForgetUserMailSendOtp.controller.js";
import { userOtpVerification } from "../../Controller/User/userOtpVerification.controller.js";
import setNewPassword from "../../Controller/User/setNewPassword.controller.js";
import { oauthLoginController } from "../../Controller/User/authLogin.controller.js";
import { isAuthenticated, isAdmin } from "../../Middleware/auth.middleware.js";
import { getUserProfile } from "../../Controller/User/getUserProfile.controller.js";
import getUserDetails from "../../Controller/User/getUserDetails.controller.js";
import getUserCreatedRecipe from "../../Controller/User/GetUserCreatedRecipe.controller.js";
import getAllUser from "../../Controller/User/getAllUser.controller.js";
import updateUser from "../../Controller/User/updateUser.controller.js";
import { upload } from "../../Middleware/multer.middleware.js";
import adminLogin from "../../Controller/Admin/user/adminLogin.controller.js";
import getTopCreators from "../../Controller/User/getTopUser.controller.js";
import adminEditUser from "../../Controller/Admin/user/editUser.controller.js";
import rateLimit from "express-rate-limit";
import { verify } from "crypto";
import { verifyEmail } from "../../Controller/User/verify-email.controller.js";



const authLimiter = rateLimit({
      windowMs: 5 * 60 * 1000,   // 5 minutes
      max: 20,
      message: { message: "Too many login attempts, please wait 5 minutes" }
});


const router = Router();
/**
 * @swagger
 * tags:
 *   - name: Admin
 *     description: Admin routes
 */

/**
 * @swagger
 * /users/admin/login:
 *   post:
 *     summary: Admin login
 *     tags: [Admin]
 *     description: Logs in an admin user and sets HTTP-only access & refresh tokens.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: admin@example.com
 *               password:
 *                 type: string
 *                 example: yourPassword123
 *     responses:
 *       200:
 *         description: Successful admin login
 *         headers:
 *           Set-Cookie:
 *             description: HTTP-only cookies with accessToken and refreshToken
 *             schema:
 *               type: string
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 data:
 *                   type: object
 *                   properties:
 *                     user:
 *                       type: object
 *                       properties:
 *                         _id:
 *                           type: string
 *                         firstName:
 *                           type: string
 *                         lastName:
 *                           type: string
 *                         email:
 *                           type: string
 *                         role:
 *                           type: string
 *                           enum: [admin, master]
 *                 message:
 *                   type: string
 *                   example: User logged in successfully
 *       400:
 *         description: Invalid credentials or unauthorized access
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
 *                   example: Only admin can access this route
 */
// admin routes
router.route("/").get(isAuthenticated, isAdmin, getAllUser); // admin route
router.route("/admin/login").post(adminLogin);
router.route("/admin/edit/:id").put(isAuthenticated, isAdmin, adminEditUser);


router.route("/signup").post(registerUser);
router.route("/user-personal-data").post(isAuthenticated, updateGenderAndAge);
router.route("/user-other-data").post(isAuthenticated, updateOtherDataToCalCalories);
router.route("/login").post(authLimiter, loginUser);

router.route("/logout").post(isAuthenticated, logoutUser);
router.route("/update").put(
      isAuthenticated,
      upload.fields([
            {
                  name: 'profilePicture',
                  maxCount: 1
            }
      ]),
      updateUser);
router.route("/profile").get(isAuthenticated, getUserProfile);
router.route("/profile/:id").get(getUserDetails);
router.route("/otp").post(SendOtpForForgottenUserEmail);
router.route("/otp-verify").post(userOtpVerification);
router.route("/reset-password").post(setNewPassword);
router.route("/recipes/:id").get(isAuthenticated, getUserCreatedRecipe);

// Google authentication route
router.get(
      "/auth/google",
      passport.authenticate("google", { scope: ["profile", "email"] })
);

// Google callback route using a custom callback
router.get("/auth/google/callback", (req, res, next) => {
      passport.authenticate("google", { session: false }, (err, data, info) => {
            if (err) {
                  return next(err);
            }
            // Now handle cookie setting and response via your controller
            oauthLoginController(data, req, res);
      })(req, res, next);
});

// router.route('/otp-generate').post(userOtpGenerator)
// router.route('/verify-email').post(verifyEmail)
// router.route('/forget-password-request').post(forgotPasswordRequest)
// router.route('/forget-password').post(forgotPassword)

router.route('/get-all').get(getAllUser)
router.route('/top-creators').get(getTopCreators)
router.route('/email-verification').post(verifyEmail);

export default router;
