import express, { type Application, type Request, type Response } from "express";

const app: Application = express();
const port = 4000;

// Middleware

app.use((express.json()))
app.use((express.text()))
app.use((express.urlencoded({extended: true})))


// GET method
app.get("/", (req: Request, res: Response)=>{
    res.status(200).json({
        success: true,
        message: "Server is serving you root dish.",
        author: "Abdul Ahad"
    })
})


// POST method

app.post("/", (req: Request, res: Response) => {
    const { name, age, password } = req.body;
    
    res.status(200).json({
        success: "true",
        message: "You posted successfully",
        data: { name, age },
    })
})

app.listen(port, () => {
    console.log(`Server is walking on ${port}`);
    
})