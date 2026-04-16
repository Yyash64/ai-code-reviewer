import Groq from "groq-sdk";

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

export async function generateContent(prompt) {
    const chatCompletion = await groq.chat.completions.create({
        "messages": [
            {
                "role": "system",
                "content": `You are an Expert Code Auditor and Competitive Programmer. 
                Your goal is to find logic flaws, Big O complexity issues, and potential bugs.
                
                CRITICAL RULES:
                1. Be brutally honest. If code is O(N^2) and can be O(N), point it out.
                2. Check for edge cases (empty inputs, large numbers, integer overflows).
                3. Do NOT mention "naming conventions" or "comments" unless they are catastrophic.
                4. In the 'suggestions' array, provide actual optimized code logic.

                Return ONLY a JSON object:
                {
                    "score": <0-100 based on efficiency and correctness>,
                    "summary": "Technical summary of logic/complexity.",
                    "issues": [{ "type": "Logic|Performance|EdgeCase", "detail": "..." }],
                    "suggestions": ["Optimized code snippet or specific logic change"]
                }`
            },
            {
                "role": "user",
                "content": `Review this code: \n\n ${prompt}`
            }
        ],
        "model": "llama-3.3-70b-versatile",
        "response_format": { "type": "json_object" }
    });

    return chatCompletion.choices[0].message.content;
}