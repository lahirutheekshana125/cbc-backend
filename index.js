import express from "express"
import mongoose from "mongoose"

const app = express()

const connectionString = "mongodb://admin:1234@ac-i9euzcs-shard-00-00.1ix5d3p.mongodb.net:27017,ac-i9euzcs-shard-00-01.1ix5d3p.mongodb.net:27017,ac-i9euzcs-shard-00-02.1ix5d3p.mongodb.net:27017/?ssl=true&replicaSet=atlas-ijv51a-shard-0&authSource=admin"

mongoose.connect(connectionString).then(
    ()=>{
        console.log("Database connected")
    }
).catch(
    ()=>{
        console.log("failed to connect to the database")
    }
)

app.get("/",
    (req,res)=>{
        console.log(req)

        res.json(
            {
                message: "This is a get request"
            }
        )
        console.log("This is get request")
    }
)

app.post("/",
    (req,res)=>{
        console.log(req.body)

        res.json(
            {
                message: "This is a post request"
            }
        )
        console.log("This is post request")
    }
)

app.listen(5000,
    ()=>{
        console.log("server started")
    }
)

app.listen(5000,
    ()=>{
        console.log("server started 2")
    }
)