import express from "express";
import { JWT_SECRET } from "@repo/backend-common/config";

const app = express();

console.log("HW JWT Secret: ", JWT_SECRET);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.listen(8080, () => {
  console.log("Server is running on http://localhost:8080");
});
