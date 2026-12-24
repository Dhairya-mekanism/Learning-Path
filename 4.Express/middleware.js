const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const loggingMiddleware = (req,res,next)=>{
    console.log("logging in.");
    next();
}
app.use(loggingMiddleware);

const authMiddleware = (req,res,next)=>{
    console.log("authetication.");
    next();
}
app.use(authMiddleware);

const validationMiddleware = (req,res,next)=>{
    console.log("Validating.");
    next();
}
app.use(validationMiddleware);

app.get('/',(req,res)=>{
    console.log('router running.')
    console.log(req.body);
    res.send("Hello World!");
});

app.listen(port, ()=>{
    console.log("Server is running");
});