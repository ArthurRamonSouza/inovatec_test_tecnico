import app from "./app.js";
import dotenv from "dotenv";

dotenv.config();
const APP_PORT: number = Number(process.env.APP_PORT) || 3000;

app.get('/', (req, res) => {
  res.send('Working!')
})

app.listen(APP_PORT, () => {
    console.log(`Server runnig on port ${APP_PORT}`)
})