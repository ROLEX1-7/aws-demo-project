const express = require("express");
const app = express();

const ip = require("ip");

const PORT = 3010;

app.get("/ping" , (req,res) =>{

    res.json({
        message: "Hey did u ping me",
        serveradd: ip.address()}
    );
});

app.get("/health" , (req,res) =>{
    res.json({
        message: "checked",
        serveradd: ip.address()
    });
});

app.get("/heavy" , (req,res)=>{
    for(let i = 0 ; i<10000000000000000 ; i++){}
    res.json({
        message:"heeavy hai bhai",
        serveradd: ip.address()
    });
});

app.listen( PORT , () => {
    console.log(`Hey listening on https://localhost:${PORT}`);
});