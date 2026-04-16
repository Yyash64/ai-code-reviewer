import { generateContent } from "../services/ai.service.js";

export const getReview =async(req,res)=>{
    const { code } = req.body;
    if(!code){
        return res.status(400).json({ error: "Code is required" });
    }
    try {
        const review = await generateContent(code);
        const cleanJson = review.replace(/```json|```/g, "").trim();
        const reviewData = JSON.parse(cleanJson);
        res.json(reviewData);
    } catch (error) {
        console.error("Error generating review:", error);
        res.status(500).json({ message:"The AI review generation failed", error: "Failed to generate review" });
    }
}

