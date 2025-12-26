const express = require("express");

const SERVICE_NAME = "payment-service";
const app = express();

app.get("/", (req, res) => {
  res.send(`${SERVICE_NAME} api`);
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`${SERVICE_NAME} started on PORT ${PORT}`);
});
