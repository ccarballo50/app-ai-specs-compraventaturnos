import express from "express";
import cors from "cors";
import { mockUser } from "./middleware/mockUser";
import usersRouter from "./routes/users.routes";
import shiftsRouter from "./routes/shifts.routes";
import offersRouter from "./routes/offers.routes";


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use(express.json());
app.use(mockUser);

app.use("/users", usersRouter);
app.use("/shifts", shiftsRouter);
app.use("/offers", offersRouter);


app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Backend escuchando en http://localhost:${PORT}`);
});
