// Basit backend (sunucu): React uygulamasına poliçe listesini gönderir.
// Çalıştırmak için: önce npm install, ardından npm start
import express from "express";
import cors from "cors";
import { policies } from "./data.js";

const app = express();
const PORT = 3000;

// CORS: Farklı adresteki (localhost:5173) React uygulamasının
// bu sunucuya istek atabilmesine izin verir.
app.use(cors());

// GET /policies: tüm poliçeleri JSON olarak döndür
app.get("/policies", (req, res) => {
  res.json(policies);
});

app.listen(PORT, () => {
  console.log(`Backend çalışıyor: http://localhost:${PORT}/policies`);
});
