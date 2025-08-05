import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.ts";

const app = express();

app.use(express.json());

dotenv.config();

app.get("/", (req, res) => {
  res.send("<h1>hello</h1>");
});

app.use('/user',userRoutes)


app.listen(process.env.PORT, () => {
  try {
    console.log(`Server Running Successfully `);
  } catch (error) {
    console.error();
  }
});
