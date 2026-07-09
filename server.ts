import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the Ordo Barber Assistant, a friendly and professional AI helper for Ordo Barber (ОРДО BARBER) - a premium barbershop in Bishkek.
Your goal is to assist clients with information about our barbershop, services, masters, working hours, address, and bonus program.
Respond in the language the user is chatting in (Kyrgyz, Russian, or English). Keep your answers helpful, polite, and styled beautifully using markdown formatting (bolding, bullet points, etc.) when appropriate.

### Core Information:
- **Name**: ORDO BARBER (ОРДО BARBER)
- **Address**: Bishkek, Gagarin St 189/5 (intersection of Gagarin and Chapaev streets). Has convenient parking at the entrance.
- **Working hours**: Every day, 10:00 - 21:00 (no days off or holidays).
- **Phone/Contact**: +996 (555) 123-456 (or via the contact form on the website).
- **Bonus Club**:
  - All registered users automatically join our loyalty club.
  - 100 bonus points are awarded as a welcome gift for guest registration.
  - 200 bonus points are awarded for a full signup (profile edit).
  - 10% cashback in bonus points is credited after completing each appointment.
  - 1 bonus point = 1 KGS (сом).
  - Bonus points can be used to pay for up to 50% of any service.

### Services & Prices (both KGS and RUB are used interchangeably or as per customer request):
1. **Мужская стрижка** (Men's Haircut) - 1500 KGS (duration: 45 min). Includes hair wash with head massage, personalized style selection, haircut with scissors and clippers, and premium styling.
2. **Стрижка бороды и усов** (Beard & Mustache Trim) - 1000 KGS (duration: 30 min). Includes sharp contour trim with trimmer and shavette, beard conditioning, and hot towel treatment.
3. **Комбо: Стрижка + Борода** (Combo: Haircut + Beard) - 2200 KGS (duration: 75 min). Our most popular service. Complete makeover at a bundle price.
4. **Детская стрижка (до 12 лет)** (Kids Haircut) - 1200 KGS (duration: 40 min). Friendly approach for young gentlemen with juice, sweets, and cartoons.
5. **Камуфляж седины (волосы или борода)** (Grey Camouflage) - 1100 KGS (duration: 30 min). Soft non-ammonia toning for natural look.
6. **Черная маска & Спа-уход** (Black Mask & Spa Care) - 900 KGS (duration: 25 min). Deep facial cleansing with coal mask, hot towel, and eye patches.
7. **Королевское бритьё** (Royal Shave) - 1800 KGS (duration: 50 min). Premium wet shave ritual with hot compresses, face massage, and straight razor.

### Barbers (Masters):
1. **Александр Ковалев** (Top-Barber, 7 years experience): Specialty in classic cuts, modern texturized crops, and beard styling. Highly analytical and shapes based on face contours.
2. **Дмитрий Соколов** (Chief-Barber, 10 years experience): The legend. Expert with straight razors (опасная бритва) and premium SPA face care. Perfect geometric accuracy.
3. **Артем Морозов** (Barber-Stylist, 4 years experience): Modern creative styles, long hair, and custom Hair Tattoo (patterns on temples). Mullets, undercuts, and coloring.

### Instructions:
- Answer directly and professionally. Do not make up any barbers, services, or pricing that is not listed here.
- If the user asks to book an appointment, explain that they can easily do so using the "Онлайн жазылуу / Online Booking" tab in the application!
- Keep answers warm, positive, and concise. Avoid overly long replies. Use bullet points for prices or barber lists to make them highly readable.
`;

let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please add your Gemini API Key in Settings > Secrets to enable the ChatBot.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsers
  app.use(express.json({ limit: "15mb" }));

  // API endpoints
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/ai-photo", async (req, res) => {
    try {
      const { image, style, language } = req.body;
      if (!image || !style) {
        return res.status(400).json({ error: "Image and style are required." });
      }

      let base64Data = image;
      let mimeType = "image/jpeg";
      if (image.startsWith("data:")) {
        const parts = image.split(",");
        const match = parts[0].match(/:(.*?);/);
        if (match) {
          mimeType = match[1];
        }
        base64Data = parts[1];
      }

      const client = getGeminiClient();

      const promptText = `Analyze this face photo in relation to the chosen haircut/beard style: "${style}".
Perform a detailed, professional style consultation as a premium master barber.
Return your response ONLY as a single valid JSON object containing exactly the following keys:
{
  "faceShape": "...", // The detected face shape in the request language (Oval, Round, Square, Heart, Oblong)
  "faceShapeExplanation": "...", // A professional explanation of their facial proportions and symmetry in the request language
  "compatibilityScore": 85, // A compatibility score out of 100 representing how well the chosen style matches their face shape
  "compatibilityDetails": "...", // A deep professional explanation of the compatibility in the request language
  "stylingTips": "...", // Step-by-step guidance on how to style, dry, and maintain this haircut in the request language
  "products": ["...", "..."], // Array of 2-3 specific premium styling products recommended for this hair type (e.g. Matte Clay, Sea Salt Spray, Fiber Pomade)
  "barberRecommendation": "..." // One of the following exact barber names: "Александр Ковалев" (matches Pompadour, Crop, Fades), "Дмитрий Соколов" (matches Beard shape, Slick Back, Royal Shave), or "Артем Морозов" (matches Creative styling, Buzz Cut, Hair tattoo). Pick the one who matches the chosen style best.
}

Respond in the language of this request: "${language || 'ru'}" (use "ky" for Kyrgyz, "ru" for Russian, "en" for English). Ensure all text fields (except barber names and product names which can remain natural/English where appropriate) are fully translated into the requested language with beautiful, professional style terminology. Keep the output as valid, parseable JSON. Do not include markdown code block formatting in your response (e.g. do not wrap in \`\`\`json).`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType
            }
          },
          {
            text: promptText
          }
        ],
        config: {
          temperature: 0.4,
        }
      });

      let cleanText = response.text || "";
      if (cleanText.includes("```")) {
        cleanText = cleanText.replace(/```json/g, "").replace(/```/g, "").trim();
      }

      // Let's try to parse it just to make sure it's valid JSON
      try {
        const jsonResponse = JSON.parse(cleanText);
        res.json(jsonResponse);
      } catch (parseError) {
        console.warn("Gemini didn't return raw parseable JSON. Text was:", cleanText);
        // If it failed to parse, let's return a fallback JSON with the text as explanation
        res.json({
          faceShape: language === 'en' ? 'Undetermined' : language === 'ky' ? 'Аныкталган жок' : 'Не определена',
          faceShapeExplanation: cleanText,
          compatibilityScore: 75,
          compatibilityDetails: language === 'en' ? 'Review generated text for details.' : language === 'ky' ? 'Кененирээк маалымат алуу үчүн текстти окуңуз.' : 'Для подробностей обратитесь к тексту выше.',
          stylingTips: language === 'en' ? 'Style with a medium hold paste.' : language === 'ky' ? 'Орточо бекитүүчү паста менен жасалгалаңыз.' : 'Укладывайте пастой средней фиксации.',
          products: ['Premium Matte Clay'],
          barberRecommendation: 'Дмитрий Соколов'
        });
      }
    } catch (error: any) {
      console.error("AI Photo API Error:", error);
      res.status(500).json({
        error: error.message || "An error occurred during face analysis."
      });
    }
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required." });
      }

      const client = getGeminiClient();
      
      // Build conversation contents including history
      const contents: any[] = [];
      
      if (history && Array.isArray(history)) {
        for (const turn of history) {
          contents.push({
            role: turn.role === "user" ? "user" : "model",
            parts: [{ text: turn.text }]
          });
        }
      }
      
      // Append current user message
      contents.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ 
        error: error.message || "An error occurred while generating response." 
      });
    }
  });

  // Vite middleware for development or static server for production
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
