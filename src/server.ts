import express, { type Application, type Request, type Response } from "express";


const app: Application = express();
const port = 4000;


app.get("/", (req: Request, res: Response)=>{
    res.send("Server is serving you root dish.");
})




app.listen(port, () => {
    console.log(`Server is walking on ${port}`);
    
})