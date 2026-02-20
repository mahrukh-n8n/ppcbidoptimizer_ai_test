import { GoogleGenAI } from "@google/genai";
import { BidScenario, BiddingStrategy } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBidStrategy = async (scenario: BidScenario): Promise<string> => {
  try {
    const prompt = `
      You are an expert Amazon PPC Advertising Strategist. 
      Analyze the following bid configuration:
      
      - Base Bid: $${scenario.baseBid.toFixed(2)}
      - Bidding Strategy: ${scenario.strategy}
      
      Placements:
      1. Top of Search: +${scenario.tosModifier}% (Max Bid: $${scenario.tosBid.toFixed(2)})
      2. Product Pages: +${scenario.ppModifier}% (Max Bid: $${scenario.ppBid.toFixed(2)})
      3. Rest of Search: +${scenario.rosModifier}% (Max Bid: $${scenario.rosBid.toFixed(2)})
      
      Note: 
      - "Dynamic Bids - Up and Down" allows Amazon to increase bids by up to 100% for Top of Search and 50% for others.
      - "Down Only" and "Fixed" do not exceed the base + modifier calculation.
      
      Provide a concise, strategic assessment (max 3 sentences). 
      Is this aggressive or conservative? Point out any specific risks or opportunities with this specific mix of placements.
      Do not explain the math. Focus on strategy.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Unable to generate strategy at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI Strategy currently unavailable. Please check your API configuration.";
  }
};
