require('dotenv').config()
const express = require('express')
const sequelize = require('./db')
const PORT = process.env.PORT || 7000
const models = require('./models/models')
const cors = require('cors')
const path = require("path")

const router = require('./routes/index')

const app = express()
app.use(cors())
app.use(express.json())
app.use('/api', router )

if(process.env.NODE_ENV === "production") {
    //server static content
    //npm run bulid
    app.use(express.static(path.join("cli   ent/build")))

}

console.log(__dirname)

app.get('/', (req, res) => {
    res.status(200).json({message: 'WORKING'})
} )

app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "client/build/index.html"))
})

const start = async () => {
    try {
        await sequelize.authenticate()
        await sequelize.sync()
        app.listen(PORT, () => console.log(`Server started on port ${PORT}`))
    } catch (e) {
        console.log(e)
    }
}

start()

