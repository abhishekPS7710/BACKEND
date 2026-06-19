import express from 'express'
import './db.js'
import empModel from './model.js'

const app = express()
// middleware
app.use(express.json())

app.post('/', async (req, res) => {
    await empModel(req.body).save();
    res.send("employee data added")

})
let port = 3005

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})