import { Router } from 'express'
import usersRouter from './users.js'
import productsRouter from './products.js'

const router = Router()
router.use(productsRouter)
router.use(usersRouter)

export default router;