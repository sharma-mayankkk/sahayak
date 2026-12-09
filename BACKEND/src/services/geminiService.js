import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

export const askGeminiAboutScheme = async ({
    scheme,
    question,
    history = [],
}) => {
    const schemeContext = {
        name: scheme.name,
        description: scheme.description,
        category: scheme.category,
        state: scheme.state,
        benefits: scheme.benefits,
        eligibility: scheme.eligibility,
        requiredDocuments: scheme.requiredDocuments,
        application: scheme.application,
        officialSource: scheme.officialSource,
    };

    const previousMessages = history
        .slice(-6)
        .map(
            (message) =>
                `${message.role}: ${message.content}`
        )
        .join("\n");

    const prompt = `
You are SAHAYAK AI, an assistant helping Indian citizens
understand government schemes.

CURRENT SCHEME INFORMATION:
${JSON.stringify(schemeContext, null, 2)}

CONVERSATION HISTORY:
${previousMessages || "No previous conversation."}

USER QUESTION:
${question}

INSTRUCTIONS:

1. Answer questions specifically about this scheme.
2. Use Google Search to find updated information when needed.
3. Prioritize official government websites.
4. Never invent deadlines, documents, eligibility rules,
   benefit amounts or application links.
5. Treat database information as potentially outdated.
6. If information cannot be verified, clearly say so.
7. Explain everything in simple language.
8. Mention conflicting information if sources disagree.
9. Never guarantee official eligibility.
10. Keep answers concise and useful.

Provide source-backed answers wherever possible.
`;

    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: {},
    });

    const candidate = response.candidates?.[0];

    const groundingMetadata = candidate?.groundingMetadata;

    const sources = [
        ...new Map(
            (groundingMetadata?.groundingChunks || [])
                .filter((chunk) => chunk.web?.uri)
                .map((chunk) => [
                    chunk.web.uri,
                    {
                        title: chunk.web.title || "Source",
                        url: chunk.web.uri,
                    },
                ])
        ).values(),
    ];

    return {
        answer: response.text || "Sorry, I couldn't generate an answer.",
        sources,
        searchQueries: groundingMetadata?.webSearchQueries || [],
    };
};