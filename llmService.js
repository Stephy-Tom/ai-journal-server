const axios = require("axios");

async function analyzeLLM(text) {

  try {

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "user",
            content: `Analyze this journal entry.

Return ONLY JSON:

{
"emotion":"",
"keywords":[],
"summary":""
}

Text: ${text}`
          }
        ]
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const content = response.data.choices[0].message.content;

    return JSON.parse(content);

  } catch (error) {

    console.error("LLM Error:", error.response?.data || error.message);

    return {
      emotion: "unknown",
      keywords: [],
      summary: "Analysis unavailable"
    };

  }

}

module.exports = analyzeLLM;