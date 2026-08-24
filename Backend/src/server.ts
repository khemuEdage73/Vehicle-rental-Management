import express, {Request, Response} from "express"

const app = express();

app.use(express.json());

app.get("/", (req, res) =>{
    res.send("Home page")
})

app.listen(3000, ()=>{
    console.log("Server running on 3000")
})