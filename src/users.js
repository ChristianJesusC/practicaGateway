const express = require("express");

const app = express();

app.get('/',(req,res)=>{
    res.json([{id:1,user:"Christian"}])
})

app.get('/users/:id', (req, res) => {
  const { id } = req.params;
  res.json({ id, user: "Christian" });
});

app.listen(5000,()=>{
    console.log(`Corriendo en el puerto 5000`);
})