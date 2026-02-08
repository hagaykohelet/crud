const express = require("express")
const cors = require("cors")


const app = express()
app.use(cors())
app.use(express.json())


app.post("/post", (req, res) => {
    const data = req.body
    console.log(data);
    res.json({ msg: "hello from message" })
})


app.get("/data", (req, res) => {
    res.json({msg: "success"})
})


app.listen(3000, () => {
    console.log("server run....");
})