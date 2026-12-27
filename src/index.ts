import "dotenv/config";
import express from "express";
import factsRoutes from "./routes/facts.routes";


const app = express();
app.use(express.json());
app.use(factsRoutes);


const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
