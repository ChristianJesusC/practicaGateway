const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
const axios = require("axios");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(
  "/products",
  createProxyMiddleware({
    target: "http://localhost:4000",
    changeOrigin: true,
  })
);

app.use(
  "/users",
  createProxyMiddleware({
    target: "http://localhost:5000",
    changeOrigin: true,
  })
);

app.get("/orden/:userId/:productId", async (req, res) => {
  const { userId, productId } = req.params;

  try {
    const [userRes, productRes] = await Promise.all([
      axios.get(`http://localhost:5000/users/${userId}`),
      axios.get(`http://localhost:4000/products/${productId}`),
    ]);

    res.json({
      user: userRes.data,
      product: productRes.data,
    });
  } catch (error) {
    res.status(505).json({ error: "Error al obtener datos" });
  }
});

app.listen(PORT, () => {
  console.log(`Api principal corriendo en el puerto ${PORT}`);
});
