import express from 'express';
import cors from 'cors';

const app = express();
 
app.use(cors({
  "origin":"http://localhost:5173"
}));

const PORT = 5000;

app.get('/', (req, res) => {
  res.json({ name: "Momtaj malik", age: 21, city: "Bettih" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app; 