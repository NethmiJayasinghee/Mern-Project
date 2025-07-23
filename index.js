import express from "express"
import mongoose from "mongoose"
import bodyParser from "body-parser"
import studentRouter from "./routers/studentRouter.js"
      



const app = express()
app.use(bodyParser.json())
const connectionString="mongodb+srv://admin:1999@cluster0.mtj7ixi.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

mongoose.connect(connectionString).then(
    ()=>{
        console.log("connected to the database")
    }
).catch(
    ()=>{
        console.log("Failed to connect the database")
    }
    
)

app.use("/students",studentRouter)


app.delete("/", 
    (req,res)=>{
        res.json(
            {
                message : "This is a delete request"
            }
        )
        console.log("This is a delete request")
    }
)

app.put("/", 
    (req,res)=>{
        res.json(
            {
                message : "This is a put request"
            }
        )
        
        console.log("This is a put request")
    }
)





app.listen(5000, 
   ()=>{
       console.log("server started")
   }
)
