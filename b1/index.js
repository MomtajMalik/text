import express from 'express';

let app =express();

const port =8000;

app.get('/',(req, res)=>{
    res.json(name ="malik", age = 24, city = "bettiah");
})

app.listen(port,()=>{
    console.log(`server is running at port ${port}`)
})
