const express=require('express');
const app=express();
app.get('/',(req,res)=>res.send('Task API Running'));
app.listen(5000);
