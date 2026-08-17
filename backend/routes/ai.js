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
        difficulty: "Easy"
      },
      {
        method: "Biochar & Soil Conditioner",
        suitability: "High",
        suitabilityScore: 92,
        estimatedValue: "₹4,200 - ₹5,800 / ton",
        processing: "Controlled pyrolysis at 450°C - 500°C",
        benefits: "Locks soil carbon for 100+ years, increases crop yield by 15-20%",
        difficulty: "Medium"
      },
      {
        method: "Paddy Straw Mushroom Substrate",
        suitability: "High",
        suitabilityScore: 89,
        estimatedValue: "₹3,000 - ₹4,500 / ton",
        processing: "Soaking, pasteurization, and spawning",
        benefits: "High profit cash crop yield within 14-21 days",
        difficulty: "Medium"
      },
      {
        method: "Aerobic Organic Compost",
        suitability: "Medium",
        suitabilityScore: 78,
        estimatedValue: "₹1,400 - ₹2,200 / ton",
        processing: "Windrow composting with microbial culture",
        benefits: "Restores soil micro-flora and organic matter",
        difficulty: "Easy"
      }
    ],
    co2OffsetKg: 1400,
    burningAvoidedPercent: 100,
    aiSummary: "Paddy Straw has exceptional calorific and cellulose value. Highly demanded by regional Compressed Bio-Gas (CBG) units and mushroom growers. Baling allows bulk shipping to power plants."
  },
  'Paddy Husk': {
    overallScore: 92,
    recommendations: [
      {
        method: "Rice Husk Ash (RHA) for Cement & Silica",
        suitability: "High",
        suitabilityScore: 95,
        estimatedValue: "₹3,500 - ₹4,800 / ton",
        processing: "Controlled incineration in power plant boilers",
        benefits: "90%+ amorphous silica content used in green concrete and insulation",
        difficulty: "Easy"
      },
      {
        method: "Gasifier Fuel & Bioenergy",
        suitability: "High",
        suitabilityScore: 93,
        estimatedValue: "₹2,600 - ₹3,400 / ton",
        processing: "Direct feeding to biomass gasifiers",
        benefits: "Generates syngas for industrial heat",
        difficulty: "Easy"
      },
      {
        method: "Poultry Bedding & Insulation",
        suitability: "Medium",
        suitabilityScore: 82,
        estimatedValue: "₹2,000 - ₹2,800 / ton",
        processing: "Dust extraction and packaging",
        benefits: "Absorbs moisture and retains warmth in livestock farms",
        difficulty: "Easy"
      }
    ],
    co2OffsetKg: 1250,
    burningAvoidedPercent: 100,
    aiSummary: "Rice husk is an abundant, uniform biowaste with very low moisture. High silica content makes it valuable for energy generation and green cement production."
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
        difficulty: "Medium"
      },
      {
        method: "Activated Carbon from Coconut Shells",
        suitability: "High",
        suitabilityScore: 94,
        estimatedValue: "₹8,000 - ₹12,000 / ton",
        processing: "Carbonization & high-temperature steam activation",
        benefits: "High microporosity ideal for water purification and air filters",
        difficulty: "Hard"
      },
      {
        method: "Coir Fiber Mattresses & Geo-textiles",
        suitability: "High",
        suitabilityScore: 90,
        estimatedValue: "₹5,500 - ₹7,200 / ton",
        processing: "Fibre extraction and weaving",
        benefits: "100% biodegradable soil erosion control blankets",
        difficulty: "Medium"
      }
    ],
    co2OffsetKg: 1800,
    burningAvoidedPercent: 100,
    aiSummary: "Coconut waste is a high-value commercial biowaste. Husk yields cocopeat with massive export potential while shells produce industrial activated carbon."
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
        difficulty: "Medium"
      },
      {
        method: "Organic Liquid Fertilizer (Sap)",
        suitability: "High",
        suitabilityScore: 88,
        estimatedValue: "₹3,000 - ₹4,200 / ton",
        processing: "Sap extraction press and micro-nutrient fortification",
        benefits: "Rich in potassium and micro-nutrients for foliar spraying",
        difficulty: "Easy"
      },
      {
        method: "Handmade Artisanal Paper",
        suitability: "Medium",
        suitabilityScore: 80,
        estimatedValue: "₹3,800 - ₹5,000 / ton",
        processing: "Pulping and screen drying",
        benefits: "High tensile strength eco-paper packaging",
        difficulty: "Medium"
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
        benefits: "Replaces single-use plastics with compostable plates and food containers",
        difficulty: "Medium"
      },
      {
        method: "Sugar Mill Boiler Cogeneration Fuel",
        suitability: "High",
        suitabilityScore: 92,
        estimatedValue: "₹2,500 - ₹3,300 / ton",
        processing: "Direct feeding to captive power plants",
        benefits: "Powers sugar mills and supplies excess green grid electricity",
        difficulty: "Easy"
      },
      {
        method: "Enriched Cattle Feed / Bagasse Silage",
        suitability: "Medium",
        suitabilityScore: 81,
        estimatedValue: "₹2,000 - ₹2,900 / ton",
        processing: "Molasses & urea treatment with steam softening",
        benefits: "Emergency roughage fodder during dry seasons",
        difficulty: "Easy"
      }
    ],
    co2OffsetKg: 1550,
    burningAvoidedPercent: 100,
    aiSummary: "Sugarcane Bagasse is a prime raw material for plastic-free packaging and energy cogeneration."
  },
  'Cotton Stalks': {
    overallScore: 88,
    recommendations: [
      {
        method: "Particle Board & MDF Manufacturing",
        suitability: "High",
        suitabilityScore: 92,
        estimatedValue: "₹3,200 - ₹4,500 / ton",
        processing: "Chipping, resin mixing & hot pressing",
        benefits: "Saves natural timber forests by substituting wood particle boards",
        difficulty: "Medium"
      },
      {
        method: "Biochar & Pyrolysis Energy",
        suitability: "High",
        suitabilityScore: 90,
        estimatedValue: "₹3,800 - ₹5,200 / ton",
        processing: "Kiln pyrolysis",
        benefits: "Eradicates pink bollworm pest carryover while enhancing soil carbon",
        difficulty: "Medium"
      }
    ],
    co2OffsetKg: 1450,
    burningAvoidedPercent: 100,
    aiSummary: "Uprooted cotton stalks are hard woody stems excellent for particle board production and biochar."
  },
  'Maize Residue': {
    overallScore: 90,
    recommendations: [
      {
        method: "Nutritious Cattle Silage & Fodder",
        suitability: "High",
        suitabilityScore: 95,
        estimatedValue: "₹2,800 - ₹3,800 / ton",
        processing: "Chaffing, inoculant addition and anaerobic fermentation",
        benefits: "High digestibility fodder for dairy cattle, boosts milk yield",
        difficulty: "Easy"
      },
      {
        method: "Cellulosic Ethanol Biofuel",
        suitability: "High",
        suitabilityScore: 89,
        estimatedValue: "₹3,000 - ₹4,200 / ton",
        processing: "Enzymatic hydrolysis and fermentation",
        benefits: "2G ethanol blending for automotive fuel",
        difficulty: "Hard"
      }
    ],
    co2OffsetKg: 1350,
    burningAvoidedPercent: 100,
    aiSummary: "Corn stover (maize residue) is a nutritious fodder base for dairy livestock and a high-yield feedstock for 2G ethanol refineries."
  }
};

// Default fallback generator if waste type isn't specifically matched
function getDefaultMockAnalysis(wasteType, quantity, unit) {
  const qtyNum = parseFloat(quantity) || 100;
  const qtyTons = unit === 'kg' ? qtyNum / 1000 : qtyNum;

  return {
    overallScore: 88,
    recommendations: [
      {
        method: `Organic Bio-Composting for ${wasteType}`,
        suitability: "High",
        suitabilityScore: 90,
        estimatedValue: "₹1,800 - ₹2,500 / ton",
        processing: "Shredding and microbial decomposition",
        benefits: "Converts raw agricultural residue into nutrient-dense organic fertilizer",
        difficulty: "Easy"
      },
      {
        method: `Biomass Briquettes & Pellets`,
        suitability: "High",
        suitabilityScore: 86,
        estimatedValue: "₹2,600 - ₹3,600 / ton",
        processing: "Drying and mechanical compaction",
        benefits: "Clean thermal biomass fuel for industrial boilers",
        difficulty: "Easy"
      },
      {
        method: `Soil Mulching & Moisture Retention`,
        suitability: "Medium",
        suitabilityScore: 78,
        estimatedValue: "₹1,200 - ₹1,800 / ton",
        processing: "Surface spreading on active farm beds",
        benefits: "Prevents weed growth and retains soil moisture during dry spells",
        difficulty: "Easy"
      }
    ],
    co2OffsetKg: Math.round(qtyTons * 1350),
    burningAvoidedPercent: 100,
    aiSummary: `${wasteType} is an abundant agricultural residue. Direct composting or briquetting converts this potential waste into a sustainable revenue source while avoiding open field burning.`
  };
}

// Endpoint: AI Waste Analysis
router.post('/analyze', async (req, res) => {
  try {
    const { wasteType, quantity, unit, location, moistureContent, description } = req.body;

    if (!wasteType || !quantity) {
      return res.status(400).json({ error: 'Waste type and quantity are required for AI analysis' });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // Check if Gemini API key exists
    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `You are an expert Agricultural Engineer and Circular Economy Specialist.
Analyze the following agricultural waste entry:
- Waste Type: ${wasteType}
- Quantity: ${quantity} ${unit || 'kg'}
- Location: ${location || 'India'}
- Moisture Level: ${moistureContent || 'Standard'}
- Description: ${description || 'Harvest residue'}

Provide a structured JSON response (no markdown fences, raw JSON only) matching this exact format:
{
  "overallScore": 92,
  "recommendations": [
    {
      "method": "Utilization Method Name",
      "suitability": "High",
      "suitabilityScore": 95,
      "estimatedValue": "₹X,XXX - ₹Y,YYY / ton",
      "processing": "Required Processing Steps",
      "benefits": "Key Environmental & Economic Benefits",
      "difficulty": "Easy"
    }
  ],
  "co2OffsetKg": 1500,
  "burningAvoidedPercent": 100,
  "aiSummary": "Executive summary paragraph explaining top monetization avenues."
}`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
        });

        const responseText = response.text || '';
        // Parse JSON from output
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
        console.warn('Gemini API call failed, falling back to built-in domain AI engine:', geminiErr.message);
      }
    }

    // Fallback Domain AI Logic
    let baseAnalysis = mockAnalysisData[wasteType];
    if (!baseAnalysis) {
      baseAnalysis = getDefaultMockAnalysis(wasteType, quantity, unit);
    } else {
      // Calculate dynamic CO2 based on quantity
      const qtyNum = parseFloat(quantity) || 100;
      const qtyTons = unit === 'kg' ? qtyNum / 1000 : qtyNum;
      baseAnalysis = {
        ...baseAnalysis,
        co2OffsetKg: Math.round(qtyTons * (baseAnalysis.co2OffsetKg / 1.2 || 1400))
      };
    }

    // Artificial tiny delay for realistic AI processing feel
    await new Promise(r => setTimeout(r, 600));

    res.json({
      success: true,
      isLiveAI: false,
      note: apiKey ? 'Fallback domain AI engine used' : 'Gemini API key not set. Using built-in Agritech AI Engine.',
      analysis: baseAnalysis
    });

  } catch (err) {
    console.error('AI Analysis Error:', err);
    res.status(500).json({ error: 'Failed to complete AI analysis' });
  }
});

module.exports = router;
