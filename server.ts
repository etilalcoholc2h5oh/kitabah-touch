import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API
  let ai: GoogleGenAI | null = null;
  try {
    if (process.env.GEMINI_API_KEY) {
      ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    }
  } catch (e) {
    console.error("Failed to initialize Gemini:", e);
  }

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Kitabah Touch API" });
  });

  const historyFile = path.join(process.cwd(), 'data_history.json');
  app.post("/api/sync", (req, res) => {
    try {
      fs.writeFileSync(historyFile, JSON.stringify(req.body, null, 2));
      res.json({ status: "ok" });
    } catch (err) {
      res.status(500).json({ error: "Failed to sync" });
    }
  });

  app.get("/api/sync", (req, res) => {
    try {
      if (fs.existsSync(historyFile)) {
        const data = fs.readFileSync(historyFile, "utf-8");
        res.json(JSON.parse(data));
      } else {
        res.json([]);
      }
    } catch (err) {
      res.status(500).json({ error: "Failed to load" });
    }
  });

  // AI Routes
  app.post("/api/ai/evaluate", async (req, res) => {
    if (!ai) return res.status(503).json({ error: "AI tidak tersedia (API Key belum diatur)" });
    try {
      const { text, theme } = req.body;
      const prompt = `Sebagai guru bahasa Arab, evaluasi karangan siswa Madrasah Aliyah berikut berdasarkan tema "${theme}".
Karangan: "${text}"

Berikan evaluasi singkat dalam bahasa Indonesia mencakup:
1. Koreksi Nahwu/Sharaf dan Imla' jika ada.
2. Saran perbaikan kosakata (Mufradat).
3. Apresiasi atau saran umum terkait kesesuaian isi.
Format output sebaiknya menggunakan bullet points.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
      });
      res.json({ result: response.text });
    } catch (err) {
      res.status(500).json({ error: "Gagal mendapatkan evaluasi AI" });
    }
  });

  app.post("/api/ai/harakat", async (req, res) => {
    if (!ai) return res.status(503).json({ error: "AI tidak tersedia (API Key belum diatur)" });
    try {
      const { text } = req.body;
      const prompt = `Berikan harakat lengkap (tashkil) pada teks Arab gundul berikut dengan kaidah nahwu dan sharaf yang benar.
Hanya kembalikan teks Arab berharakatnya saja tanpa penjelasan apapun.
Teks: "${text}"`;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
      });
      res.json({ result: response.text });
    } catch (err) {
      res.status(500).json({ error: "Gagal memproses teks" });
    }
  });

  app.post("/api/ai/suggest", async (req, res) => {
    if (!ai) return res.status(503).json({ error: "AI tidak tersedia (API Key belum diatur)" });
    try {
      const { text, theme } = req.body;
      const prompt = `Seorang siswa sedang menulis karangan bahasa Arab tentang "${theme}". 
Tulisannya sejauh ini: "${text}"

Berikan 2 ide kalimat bahasa Arab selanjutnya (lengkap dengan harakat) yang bisa ia gunakan untuk melanjutkan karangan ini, beserta terjemahan bahasa Indonesianya.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
      });
      res.json({ result: response.text });
    } catch (err) {
      res.status(500).json({ error: "Gagal mendapatkan saran" });
    }
  });

  app.post("/api/ai/fix", async (req, res) => {
    if (!ai) return res.status(503).json({ error: "AI tidak tersedia (API Key belum diatur)" });
    try {
      const { text } = req.body;
      const prompt = `Perbaiki kesalahan tata bahasa (nahwu, sharaf, imla) pada teks bahasa Arab berikut tanpa mengubah makna aslinya secara drastis. 
Hanya kembalikan teks bahasa Arab yang sudah diperbaiki tanpa penjelasan apapun.
Teks: "${text}"`;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
      });
      res.json({ result: response.text });
    } catch (err) {
      res.status(500).json({ error: "Gagal memperbaiki teks" });
    }
  });

  app.post("/api/ai/translate", async (req, res) => {
    if (!ai) return res.status(503).json({ error: "AI tidak tersedia (API Key belum diatur)" });
    try {
      const { text } = req.body;
      const prompt = `Terjemahkan teks bahasa Arab berikut ke dalam bahasa Indonesia yang baik dan benar.
Teks: "${text}"`;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
      });
      res.json({ result: response.text });
    } catch (err) {
      res.status(500).json({ error: "Gagal menerjemahkan teks" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
