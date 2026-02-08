const express = require("express")
const cors = require("cors")


const app = express()
app.use(cors())
app.use(express.json())


app.post("/post",(req, res)=>{
    const data = req.body
    console.log(data);
    res.josn({msg:"hello from message"})
})



app.listen(3000, ()=>{
    console.log("server run....");
})