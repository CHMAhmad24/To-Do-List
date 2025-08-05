import express from 'express'
import userRoutes from './Routes/userRoutes.js'

import './db.js'
import cors from 'cors'

const app = express()
const port = 8000

app.use(express.json())
app.use(cors())

app.use('/api/users',userRoutes)

app.listen(port, () => {
    console.log('Server Is Running')
    console.log('Server Is Running')
    console.log('Server Is Running')
})