import { Router } from "express";
import { isAuthenticated } from "../../Middleware/auth.middleware.js";
import { followUser, unfollowUser } from "../../Controller/Follow/followUser.controller.js";


const router = Router();

/**
 * @swagger
 * /follow/{id}:
 *   post:
 *     summary: Follow a user
 *     tags:
 *       - User
 *     security:
 *       - cookieAuth: []  # if you're using HTTP-only cookie-based JWT auth
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID of the user to follow
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User followed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: User followed successfully
 *       400:
 *         description: Already following this user
 *       404:
 *         description: User not found
 */

router.route("/:id")
      .post(isAuthenticated, followUser);

/**
* @swagger
* /follow/{id}/unfollow:
*   post:
*     summary: Unfollow a user
*     tags:
*       - User
*     security:
*       - cookieAuth: []
*     parameters:
*       - in: path
*         name: id
*         required: true
*         description: ID of the user to unfollow
*         schema:
*           type: string
*     responses:
*       200:
*         description: User unfollowed successfully
*         content:
*           application/json:
*             schema:
*               type: object
*               properties:
*                 statusCode:
*                   type: integer
*                   example: 200
*                 message:
*                   type: string
*                   example: User unfollowed successfully
*       400:
*         description: Not following this user
*       404:
*         description: User not found
*/


router.route("/:id/unfollow")
      .post(isAuthenticated, unfollowUser);


export default router;