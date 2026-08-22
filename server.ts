import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory order log for demo tracking
const activeOrders: Array<{
  id: string;
  customerName: string;
  phone: string;
  type: string;
  carDetails?: { plate: string; carModel: string; color: string };
  deliveryAddress?: string;
  items: Array<{ name: string; quantity: number; price: number; notes?: string }>;
  total: number;
  status: string;
  timestamp: string;
}> = [];

// Lazy initialize Gemini client
let genAIClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!genAIClient && process.env.GEMINI_API_KEY) {
    genAIClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return genAIClient;
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    cafeteria: "Al Joulan Cafeteria",
    location: "Al Ain, UAE",
    time: new Date().toISOString(),
  });
});

// AI Craving Assistant & Menu Recommender
app.post("/api/gemini/assistant", async (req, res) => {
  try {
    const { prompt, language = "en", budget = null } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Fallback smart response if key is not yet set
      return res.json({
        recommendation: language === "ar"
          ? "ننصحك بتجربة وجبة مطافي الخاصة (Mathafi Special) مع بطاطا وجبنة مذوبة مع كأس شاي كرك بالزعفران الحار أو عصير عبود المنعش! المجموع في حدود 18 درهم."
          : "We highly recommend the iconic Mathafi Special Porotta Wrap loaded with melted cheddar & crispy fries, paired with a piping hot cup of Saffron Karak Tea or a layered 'Abood' Cocktail! Total cost is around 18-22 AED.",
        suggestedItems: ["Mathafi Special", "Saffron Karak Tea", "Abood Cocktail", "Potato Wedges Cup"],
        totalEstimatedAED: 20
      });
    }

    const systemInstruction = `You are the friendly, experienced Cafeteria Chef & Food Sommelier at Al Joulan Cafeteria (كافتيريا الجولان) in Al Ain, UAE.
Al Joulan is famous for:
- Mathafi Special Paratha Wrap (15 AED) & Double Mathafi Combo (24 AED)
- Zinker Turkish Sandwich (14 AED)
- Hassan Mattar Chicken Wrap (13 AED)
- Francisco Chicken Sub (14 AED)
- Falafel Supreme Roll (8 AED)
- Joulan Mega Club Sandwich (18 AED)
- Double Beef Charcoal Burger (16 AED)
- Potato Wedges Cup (8 AED) & Cheesy Curly Fries (11 AED)
- Fresh Juices: Abood Cocktail (12 AED), Burj Al Arab layered (14 AED), Awar Qalb (13 AED), Fresh Mango (10 AED), Avocado Honey & Almonds (14 AED), Lemon Mint (9 AED)
- Hot Drinks: Saffron Karak Chai (2 AED), Cardamom Karak (1.5 AED), Zaatar Tea (2 AED), Horlicks (3 AED)

User preference: Language requested is "${language}" (support English or Arabic based on user selection).
User budget: ${budget ? budget + ' AED' : 'Flexible'}.

Provide an appetizing, direct recommendation explaining why this combination hits the spot for Al Ain locals/visitors. Give a warm authentic UAE cafeteria vibe. Keep response concise (2-4 sentences max), list the top 2-4 items, and calculate the total AED.
Return valid JSON with:
{
  "recommendation": "string",
  "suggestedItems": ["item1", "item2"],
  "totalEstimatedAED": number
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "{}";
    const data = JSON.parse(text);
    res.json(data);
  } catch (err: any) {
    console.error("Gemini assistant error:", err);
    res.status(500).json({
      error: "Failed to generate recommendation",
      recommendation: "Try our bestsellers: Mathafi Special Wrap with French Fries & a fresh cup of Saffron Karak Tea!",
      suggestedItems: ["Mathafi Special", "Saffron Karak Tea"],
      totalEstimatedAED: 17
    });
  }
});

// Submit / Log Order
app.post("/api/order/submit", (req, res) => {
  const { customerName, phone, type, carDetails, deliveryAddress, items, total } = req.body;
  const newOrder = {
    id: `AJ-${Math.floor(1000 + Math.random() * 9000)}`,
    customerName: customerName || "Guest Customer",
    phone: phone || "",
    type: type || "car_service",
    carDetails,
    deliveryAddress,
    items: items || [],
    total: Number(total) || 0,
    status: "Received & Kitchen Preparing",
    timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
  };

  activeOrders.unshift(newOrder);
  res.json({ success: true, order: newOrder });
});

// Get order status
app.get("/api/order/:id", (req, res) => {
  const order = activeOrders.find((o) => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }
  res.json(order);
});

// Vite middleware or static serving
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Al Joulan Cafeteria app running on http://0.0.0.0:${PORT}`);
  });
}

setupVite();
