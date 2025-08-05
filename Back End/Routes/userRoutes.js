import express from 'express'
import { getUsers, createUsers, updateUser, deleteUser } from '../Controllers/users.js'
import { isValidated, validateUser } from '../MiddleWares/validator.js'

const router = express.Router()

router.post('/', validateUser, isValidated, createUsers)
router.get('/', getUsers)
router.put('/:userId', updateUser)
router.delete('/:userId', deleteUser)

export default router