/**
 * @swagger
 * components:
 *   schemas:
 *     Ingredient:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "64c25f59d03ac204a8f3ed34"
 *         name:
 *           type: string
 *           example: "Tomato"
 *         category:
 *           type: string
 *           example: "Vegetable"
 *         calories:
 *           type: number
 *           example: 18
 *         protein:
 *           type: number
 *           example: 0.9
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2024-01-01T00:00:00.000Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2024-01-02T00:00:00.000Z"
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     NutritionComponent:
 *       type: object
 *       properties:
 *         name:
 *           type: object
 *           properties:
 *             en:
 *               type: string
 *               example: "Protein"
 *             ar:
 *               type: string
 *               example: "بروتين"
 *         amount:
 *           type: number
 *           example: 25.5
 *         unit:
 *           type: object
 *           properties:
 *             en:
 *               type: string
 *               example: "grams"
 *             ar:
 *               type: string
 *               example: "جرام"
 *         percentOfDailyNeeds:
 *           type: number
 *           example: 34.7
 *
 *     Nutrition:
 *       type: object
 *       properties:
 *         nutrients:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/NutritionComponent'
 *         glycemixIndex:
 *           type: number
 *           example: 45
 *         glycemicLoad:
 *           type: number
 *           example: 12.3
 *         nutritionBalanceScore:
 *           type: number
 *           example: 87
 */



/**
 * @swagger
 * components:
 *   schemas:
 *     Recipe:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "60c72b2f5f1b2c001f3e4567"
 *         title:
 *           type: object
 *           properties:
 *             en:
 *               type: string
 *               example: "Grilled Chicken"
 *             ar:
 *               type: string
 *               example: "دجاج مشوي"
 *         slug:
 *           type: string
 *           example: "grilled-chicken"
 *         description:
 *           type: object
 *           properties:
 *             en:
 *               type: string
 *               example: "A delicious grilled chicken recipe."
 *             ar:
 *               type: string
 *               example: "وصفة دجاج مشوي لذيذة."
 *         ingredients:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               details:
 *                 type: string
 *                 example: "60c72b2f5f1b2c001f3e1234"
 *               nameClean:
 *                 type: object
 *                 properties:
 *                   en:
 *                     type: string
 *                     example: "chicken breast"
 *                   ar:
 *                     type: string
 *                     example: "صدر دجاج"
 *               ingrText:
 *                 type: object
 *                 properties:
 *                   en:
 *                     type: string
 *                     example: "2 boneless chicken breasts"
 *                   ar:
 *                     type: string
 *                     example: "2 صدور دجاج بدون عظم"
 *               amount:
 *                 type: number
 *                 example: 2
 *               unit:
 *                 type: object
 *                 properties:
 *                   en:
 *                     type: string
 *                     example: "pieces"
 *                   ar:
 *                     type: string
 *                     example: "قطع"
 *         nutrition:
 *           $ref: '#/components/schemas/Nutrition'
 *         instructions:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               step:
 *                 type: object
 *                 properties:
 *                   en:
 *                     type: string
 *                     example: "Preheat the grill."
 *                   ar:
 *                     type: string
 *                     example: "سخن الشواية."
 *               image:
 *                 type: object
 *                 properties:
 *                   url:
 *                     type: string
 *                     example: "https://example.com/image.jpg"
 *                   key:
 *                     type: string
 *                     example: "uploads/instructions/image123.jpg"
 *         servings:
 *           type: number
 *           example: 4
 *         time:
 *           type: number
 *           example: 45
 *         cuisine:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               en:
 *                 type: string
 *                 example: "American"
 *               ar:
 *                 type: string
 *                 example: "أمريكي"
 *         category:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               en:
 *                 type: string
 *                 example: "Dinner"
 *               ar:
 *                 type: string
 *                 example: "عشاء"
 *         healthLabels:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               en:
 *                 type: string
 *                 example: "Low-Fat"
 *               ar:
 *                 type: string
 *                 example: "قليل الدهون"
 *         dietLabels:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               en:
 *                 type: string
 *                 example: "Keto"
 *               ar:
 *                 type: string
 *                 example: "كيتو"
 *         thumbnail:
 *           type: object
 *           properties:
 *             url:
 *               type: string
 *               example: "https://example.com/thumb.jpg"
 *             key:
 *               type: string
 *               example: "uploads/thumbnails/thumb123.jpg"
 *         views:
 *           type: number
 *           example: 134
 *         otherImages:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               url:
 *                 type: string
 *                 example: "https://example.com/image2.jpg"
 *               key:
 *                 type: string
 *                 example: "uploads/images/img2.jpg"
 *         videoUrl:
 *           type: string
 *           example: "https://youtube.com/watch?v=xyz123"
 *         metadata:
 *           type: object
 *           properties:
 *             imported:
 *               type: boolean
 *               example: true
 *             site:
 *               type: string
 *               example: "example.com"
 *             originalUrl:
 *               type: string
 *               example: "https://example.com/recipe/123"
 *             importDate:
 *               type: string
 *               format: date-time
 *         likedBy:
 *           type: array
 *           items:
 *             type: string
 *             example: "60c72b2f5f1b2c001f3e9999"
 *         comments:
 *           type: array
 *           items:
 *             type: string
 *             example: "60c72b2f5f1b2c001f3e8888"
 *         createdBy:
 *           type: string
 *           example: "60c72b2f5f1b2c001f3e7777"
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */
