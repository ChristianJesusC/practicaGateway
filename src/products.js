const express = require("express");

const app = express();

app.get('/',(req,res)=>{
    res.json([{id:101,name:"Laptop"}])
})

app.get('/products/:id', (req, res) => {
  const { id } = req.params;
  res.json({ id, name: "Laptop" });
});

app.listen(4000,()=>{
    console.log(`Corriendo en el puerto 4000`);
})