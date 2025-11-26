export const handler = async (event) => {
  // 1. Extract product name from query parameters
  const product = event.queryStringParameters?.product;

  if (!product) {
    return {
      statusCode: 400,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ error: "Missing product parameter" }),
    };
  }

  // 2. Get API Key from environment variable
  const apiKey = process.env.GEMINI_KEY;
  if (!apiKey) {
    return {
        statusCode: 500,
        headers: { "Access-Control-Allow-Origin": "*" },
        body: JSON.stringify({ error: "Server Error: API Key missing" })
    };
  }
  
  // 3. Prepare Gemini API Call
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
  const prompt = `Analyze the online sentiment for the product: ${product}. Return a strict JSON object with two fields: "trust_score" (number out of 10) and "summary" (2 sentences max)`;

  try {
    // 4. Native fetch call
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
            responseMimeType: "application/json"
        }
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini API Error: ${response.statusText}`);
    }

    const data = await response.json();
    const resultText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!resultText) {
        throw new Error("No content generated");
    }

    // 5. Return success response with CORS
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json"
      },
      body: resultText,
    };

  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ error: error.message }),
    };
  }
};