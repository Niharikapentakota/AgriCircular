const express = require('express');
const router = express.Router();
const { GoogleGenAI } = require('@google/genai');

// Domain Fallback Database for realistic agricultural waste analysis
const mockAnalysisData = {
  'Paddy Straw': {
    overallScore: 95,
    recommendations: [
      {
        method: "Biomass Pellets / Compressed Bio-Gas (CBG)",
        suitability: "High",
        suitabilityScore: 96,
        estimatedValue: "₹2,800 - ₹3,600 / ton",
        processing: "Shredding, drying & mechanical briquetting/pelleting",
        benefits: "Direct substitute for industrial coal, zero stubble burning pollution",
        difficulty: "Easy",
        potentialBuyers: "Bioenergy Plants, Brick Kilns, Power Grids"
      },
      {
        method: "Biochar & Soil Conditioner",
        suitability: "High",
        suitabilityScore: 92,
        estimatedValue: "₹4,200 - ₹5,800 / ton",
        processing: "Controlled pyrolysis at 450°C - 500°C",
        benefits: "Locks soil carbon for 100+ years, increases crop yield by 15-20%",
        difficulty: "Medium",
        potentialBuyers: "Organic Farms, Carbon Credit Aggregators"
      },
      {
        method: "Paddy Straw Mushroom Substrate",
        suitability: "High",
        suitabilityScore: 89,
        estimatedValue: "₹3,000 - ₹4,500 / ton",
        processing: "Soaking, pasteurization, and spawning",
        benefits: "High profit cash crop yield within 14-21 days",
        difficulty: "Medium",
        potentialBuyers: "Mushroom Cultivators, Agri-Enterprises"
      },
      {
        method: "Aerobic Organic Compost",
        suitability: "Medium",
        suitabilityScore: 78,
        estimatedValue: "₹1,400 - ₹2,200 / ton",
        processing: "Windrow composting with microbial culture",
        benefits: "Restores soil micro-flora and organic matter",
        difficulty: "Easy",
        potentialBuyers: "Local Farmers, Nurseries"
      }
    ],
    co2OffsetKg: 1400,
    burningAvoidedPercent: 100,
    aiSummary: "Paddy Straw has exceptional calorific and cellulose value. Highly demanded by regional Compressed Bio-Gas (CBG) units and mushroom growers."
  },
  'Coconut Waste': {
    overallScore: 97,
    recommendations: [
      {
        method: "Cocopeat & Coir Pith Blocks",
        suitability: "High",
        suitabilityScore: 98,
        estimatedValue: "₹6,000 - ₹8,500 / ton",
        processing: "Husk decortication, sieving & hydraulic compaction",
        benefits: "Premium growing medium for greenhouse horticulture & export market",
        difficulty: "Medium",
        potentialBuyers: "Horticulture Exporters, Greenhouses"
      },
      {
        method: "Activated Carbon from Coconut Shells",
        suitability: "High",
        suitabilityScore: 94,
        estimatedValue: "₹8,000 - ₹12,000 / ton",
        processing: "Carbonization & high-temperature steam activation",
        benefits: "High microporosity ideal for water purification and air filters",
        difficulty: "Hard",
        potentialBuyers: "Water Treatment Plants, Industrial Filter Makers"
      }
    ],
    co2OffsetKg: 1800,
    burningAvoidedPercent: 100,
    aiSummary: "Coconut waste is a high-value commercial biowaste. Husk yields cocopeat with export potential while shells produce industrial activated carbon."
  },
  'Banana Waste': {
    overallScore: 89,
    recommendations: [
      {
        method: "Natural Fiber Extraction for Eco-Textiles",
        suitability: "High",
        suitabilityScore: 94,
        estimatedValue: "₹4,500 - ₹6,500 / ton",
        processing: "Pseudostem rasping and fiber extraction machine",
        benefits: "Replaces synthetic polyester with biodegradable natural fiber",
        difficulty: "Medium",
        potentialBuyers: "Textile Mills, Handicraft Cooperatives"
      },
      {
        method: "Organic Liquid Fertilizer (Sap)",
        suitability: "High",
        suitabilityScore: 88,
        estimatedValue: "₹3,000 - ₹4,200 / ton",
        processing: "Sap extraction press and micro-nutrient fortification",
        benefits: "Rich in potassium and micro-nutrients for foliar spraying",
        difficulty: "Easy",
        potentialBuyers: "Organic Fertilizer Manufacturers"
      }
    ],
    co2OffsetKg: 1300,
    burningAvoidedPercent: 100,
    aiSummary: "Banana pseudostems contain long natural fibers suitable for sustainable textile fashion, handicraft paper, and liquid organic potassium fertilizer."
  },
  'Sugarcane Waste': {
    overallScore: 93,
    recommendations: [
      {
        method: "Paper Pulp & Biodegradable Tableware",
        suitability: "High",
        suitabilityScore: 96,
        estimatedValue: "₹3,400 - ₹4,800 / ton",
        processing: "Fiber depithing & chemical/mechanical pulping",
        benefits: "Replaces single-use plastics with compostable plates and packaging",
        difficulty: "Medium",
        potentialBuyers: "Packaging Manufacturers, Eco-tableware Brands"
      },
      {
        method: "Boiler Cogeneration Fuel",
        suitability: "High",
        suitabilityScore: 92,
        estimatedValue: "₹2,500 - ₹3,300 / ton",
        processing: "Direct feeding to captive power boilers",
        benefits: "Powers sugar mills and supplies excess green electricity",
        difficulty: "Easy",
        potentialBuyers: "Sugar Mills, Biomass Power Plants"
      }
    ],
    co2OffsetKg: 1550,
    burningAvoidedPercent: 100,
    aiSummary: "Sugarcane Bagasse is a prime raw material for plastic-free packaging and energy cogeneration."
  }
};

function getDefaultMockAnalysis(wasteType, quantity, unit) {
  const qtyNum = parseFloat(quantity) || 100;
  const qtyTons = unit === 'kg' ? qtyNum / 1000 : qtyNum;

  return {
    overallScore: 88,
    recommendations: [
      {
        method: `Bio-Briquettes & Pellets from ${wasteType}`,
        suitability: "High",
        suitabilityScore: 92,
        estimatedValue: "₹2,500 - ₹3,600 / ton",
        processing: "Drying, shredding & high-pressure mechanical compaction",
        benefits: "Direct replacement for fossil coal, eliminates open-air burning pollution",
        difficulty: "Easy",
        potentialBuyers: "Biomass Power Plants, Industrial Kilns"
      },
      {
        method: `Enriched Organic Compost`,
        suitability: "High",
        suitabilityScore: 88,
        estimatedValue: "₹1,500 - ₹2,200 / ton",
        processing: "Shredding and microbial culture inoculants in windrow piles",
        benefits: "Restores soil organic carbon, improves moisture retention",
        difficulty: "Easy",
        potentialBuyers: "Local Farmers, Organic Nurseries"
      },
      {
        method: `Mushroom Cultivation Substrate`,
        suitability: "Medium",
        suitabilityScore: 80,
        estimatedValue: "₹2,800 - ₹4,000 / ton",
        processing: "Water soaking, heat pasteurization, and spawn inoculation",
        benefits: "Generates high-value commercial edible mushrooms",
        difficulty: "Medium",
        potentialBuyers: "Mushroom Farms, Agri-enterprises"
      }
    ],
    co2OffsetKg: Math.round(qtyTons * 1350),
    burningAvoidedPercent: 100,
    aiSummary: `${wasteType} possesses excellent lignocellulosic properties. Converting it into bio-briquettes, compost, or mushroom substrate yields sustainable income while reducing carbon footprint.`
  };
}

// POST /api/ai/analyze - Waste Analysis with Gemini API & domain fallback
router.post('/analyze', async (req, res) => {
  try {
    const { wasteType, quantity, unit, location, moistureContent, description } = req.body;

    if (!wasteType || !quantity) {
      return res.status(400).json({ error: 'Waste type and quantity are required for AI analysis' });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `You are AgriCircular AI, an expert Agricultural Waste Specialist.
Analyze the following biowaste listing:
- Waste Type: ${wasteType}
- Quantity: ${quantity} ${unit || 'kg'}
- Location: ${location || 'India'}
- Description: ${description || 'Agricultural harvest residue'}

Respond strictly with a valid raw JSON object (no markdown, no backticks, no markdown fence):
{
  "overallScore": 92,
  "recommendations": [
    {
      "method": "Option Name",
      "suitability": "High",
      "suitabilityScore": 94,
      "estimatedValue": "₹X,XXX - ₹Y,YYY / ton",
      "processing": "Processing details",
      "benefits": "Environmental & economic gains",
      "difficulty": "Easy",
      "potentialBuyers": "Target Buyer Types"
    }
  ],
  "co2OffsetKg": 1400,
  "burningAvoidedPercent": 100,
  "aiSummary": "Executive summary paragraph."
}`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
        });

        const responseText = response.text || '';
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsedData = JSON.parse(jsonMatch[0]);
          return res.json({
            success: true,
            isLiveAI: true,
            analysis: parsedData
          });
        }
      } catch (geminiErr) {
        console.warn('Gemini API call error, utilizing Agritech fallback AI:', geminiErr.message);
      }
    }

    // Fallback Domain AI Logic
    let baseAnalysis = mockAnalysisData[wasteType];
    if (!baseAnalysis) {
      baseAnalysis = getDefaultMockAnalysis(wasteType, quantity, unit);
    } else {
      const qtyNum = parseFloat(quantity) || 100;
      const qtyTons = unit === 'kg' ? qtyNum / 1000 : qtyNum;
      baseAnalysis = {
        ...baseAnalysis,
        co2OffsetKg: Math.round(qtyTons * 1400)
      };
    }

    res.json({
      success: true,
      isLiveAI: false,
      note: apiKey ? 'Fallback AI engine used' : 'Built-in AgriCircular AI Engine used.',
      analysis: baseAnalysis
    });

  } catch (err) {
    console.error('AI Analysis Error:', err);
    res.status(500).json({ error: 'Failed to complete AI analysis' });
  }
});

// POST /api/ai/chat - AgriCircular Chatbot Assistant
router.post('/chat', async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `You are AgriCircular AI, a helpful, encouraging, and knowledgeable virtual assistant specialized in agricultural waste utilization, stubble burning reduction, organic composting, bioenergy briquettes, biochar, and circular economy practices for Indian farmers and biowaste recyclers.
User message: "${message}"

Give a clear, practical, easy-to-understand response (in bullet points where appropriate). Keep tone friendly and empowering. Include real estimate ranges in Indian Rupees (₹) and safety/processing tips where helpful.`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
        });

        if (response && response.text) {
          return res.json({
            success: true,
            reply: response.text,
            isLiveAI: true
          });
        }
      } catch (geminiErr) {
        console.warn('Gemini chat error, fallback used:', geminiErr.message);
      }
    }

    // Smart Fallback Domain Chatbot
    const lowerMsg = message.toLowerCase();
    let reply = "";

    if (lowerMsg.includes('paddy straw') || lowerMsg.includes('stubble')) {
      reply = `🌾 **Paddy Straw (Stubble) Utilization Guide:**\n\n` +
        `Instead of burning paddy straw, here are the top 3 profitable ways to utilize it:\n\n` +
        `1. **Bio-briquettes / CBG Fuel:** Compacted paddy straw can be sold to Compressed Bio-Gas (CBG) plants or industrial power boilers. Estimated Value: **₹2,500 – ₹3,500 per ton**.\n` +
        `2. **Paddy Straw Mushroom Cultivation:** Paddy straw is an ideal substrate for growing high-demand edible mushrooms with a crop cycle of just 14–20 days.\n` +
        `3. **Organic Composting & Biochar:** In-situ decomposition with microbial spray converts straw into rich organic humus, restoring soil nitrogen and carbon.\n\n` +
        `💡 *Tip: Use the 'Add Waste' section on AgriCircular to connect directly with regional biomass buyers!*`;
    } else if (lowerMsg.includes('banana') || lowerMsg.includes('pseudostem')) {
      reply = `🍌 **Banana Waste-to-Value Opportunities:**\n\n` +
        `Banana pseudostems and stalks offer rich economic potential:\n\n` +
        `1. **Eco-Friendly Fiber:** Banana stem fiber can be extracted for high-strength eco-textiles and biodegradable paper packaging. Estimated Value: **₹4,500 – ₹6,500 per ton**.\n` +
        `2. **Liquid Organic Sap (Potassium Booster):** Pressing banana stem liquid yields a potassium-rich organic liquid fertilizer suitable for foliar sprays.\n` +
        `3. **Artisanal Paper & Crafts:** Banana pulp is widely used in handmade paper production.`;
    } else if (lowerMsg.includes('coconut') || lowerMsg.includes('coir')) {
      reply = `🥥 **Coconut Waste Monetization:**\n\n` +
        `1. **Cocopeat Blocks:** Coconut husk pith is shredded and compressed into cocopeat blocks, heavily demanded in greenhouse horticulture and export markets. Value: **₹6,000 – ₹8,500 per ton**.\n` +
        `2. **Activated Carbon from Shells:** Hard coconut shells yield high-grade activated carbon used in water purification filters worldwide (Value: **₹8,000 – ₹12,000+ per ton**).\n` +
        `3. **Coir Erosion Blankets:** Fibers are woven into geo-textiles to prevent soil erosion.`;
    } else if (lowerMsg.includes('sugarcane') || lowerMsg.includes('bagasse')) {
      reply = `🎋 **Sugarcane Bagasse Solutions:**\n\n` +
        `1. **Biodegradable Tableware:** Bagasse pulp replaces plastic plates and containers (Value: **₹3,400 – ₹4,800 per ton**).\n` +
        `2. **Co-generation Fuel:** Sugar mills use bagasse boilers to generate green grid electricity.\n` +
        `3. **Cattle Feed Silage:** Steam-treated bagasse mixed with molasses serves as roughage fodder.`;
    } else if (lowerMsg.includes('burn') || lowerMsg.includes('pollution') || lowerMsg.includes('co2')) {
      reply = `🔥 **Why Stop Stubble Burning?**\n\n` +
        `• Burning 1 ton of straw destroys **5.5 kg Nitrogen, 2.3 kg Phosphorus, 25 kg Potassium, and 1.2 kg Sulphur** in your soil.\n` +
        `• Open burning emits toxic fine particulate matter (PM2.5) and CO₂ gases.\n` +
        `• **AgriCircular Solution:** Log your waste on our platform so buyers pay you for what was previously burned!`;
    } else {
      reply = `🌱 **AgriCircular AI Assistant:**\n\n` +
        `I am here to help you monetize your agricultural biowaste! You can ask me:\n` +
        `• *"How can I convert paddy straw into bio-briquettes?"*\n` +
        `• *"What is the estimated value of 500 kg coconut husk?"*\n` +
        `• *"How to make organic compost from maize stalks?"*\n` +
        `• *"How does AgriCircular marketplace connect farmers to buyers?"*\n\n` +
        `Feel free to enter your waste quantity and location, and I will recommend the best circular economy conversion pathway!`;
    }

    res.json({
      success: true,
      reply,
      isLiveAI: false
    });

  } catch (err) {
    console.error('AI Chat Error:', err);
    res.status(500).json({ error: 'Failed to process AI chat request' });
  }
});

// POST /api/ai/estimate-value - Value Estimator endpoint
router.post('/estimate-value', (req, res) => {
  try {
    const { wasteType, quantity, unit, location } = req.body;
    const qtyNum = parseFloat(quantity) || 100;
    const qtyTons = unit === 'kg' ? qtyNum / 1000 : qtyNum;

    const priceMap = {
      'Paddy Straw': { min: 2500, max: 3500 },
      'Paddy Husk': { min: 2800, max: 4200 },
      'Sugarcane Waste': { min: 2600, max: 4500 },
      'Coconut Waste': { min: 6000, max: 9500 },
      'Banana Waste': { min: 4000, max: 6200 },
      'Corn Stalk': { min: 2400, max: 3600 },
      'Animal Waste': { min: 1800, max: 2800 },
      'Default': { min: 2000, max: 3200 }
    };

    const rate = priceMap[wasteType] || priceMap['Default'];
    const minTotal = Math.round(qtyTons * rate.min);
    const maxTotal = Math.round(qtyTons * rate.max);
    const co2SavedKg = Math.round(qtyTons * 1380);

    res.json({
      success: true,
      wasteType,
      quantity: qtyNum,
      unit: unit || 'kg',
      quantityTons: qtyTons.toFixed(2),
      estimatedValueRange: {
        min: minTotal,
        max: maxTotal,
        currency: '₹',
        formatted: `₹${minTotal.toLocaleString('en-IN')} – ₹${maxTotal.toLocaleString('en-IN')}`
      },
      perTonRate: `₹${rate.min} – ₹${rate.max} / ton`,
      co2SavedKg,
      disclaimer: 'This is an approximate estimate and may vary based on location, quality, moisture content, local market demand, and processing.'
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to compute estimate' });
  }
});

module.exports = router;
