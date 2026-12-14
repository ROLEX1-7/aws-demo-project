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

app.listen( PORT , () => {
    console.log(`Hey listening on https://localhost:${PORT}`);
});