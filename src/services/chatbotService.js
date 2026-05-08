const HF_TOKEN = import.meta.env.VITE_AI_TOKEN; 
const MODEL = "mistralai/Mistral-7B-Instruct-v0.2";

export const getAIResponse = async (messages, dashboardContext) => {
  // 1. Strict validation of token
  if (!HF_TOKEN || HF_TOKEN.length < 10) {
    return "Mission Control: AI token is invalid. Please verify VITE_AI_TOKEN in your .env file.";
  }

  // 2. Intelligent System Prompt
  const systemPrompt = `You are the SpacePulse AI. Answer ONLY with this data:
- ISS: Lat ${dashboardContext.issPosition?.latitude}, Lon ${dashboardContext.issPosition?.longitude}
- Speed: 27,600 km/h
- Location: ${dashboardContext.nearestPlace}
- News: ${dashboardContext.news?.slice(0, 2).map(n => n.title).join('; ')}
`;

  try {
    const userMsg = messages[messages.length - 1].content;
    
    // 3. Attempt direct fetch with minimal headers to reduce CORS preflight complexity
    const response = await fetch(
      `https://api-inference.huggingface.co/models/${MODEL}`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${HF_TOKEN.trim()}`,
          // Some environments block application/json preflights; we'll keep it but handle the fail
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: `[INST] ${systemPrompt} \n User: ${userMsg} [/INST]`,
          parameters: { max_new_tokens: 150, temperature: 0.1, wait_for_model: true }
        })
      }
    );

    if (!response.ok) {
      if (response.status === 503) return "Mission Control: AI is initializing in the orbital cloud. Please retry in 10 seconds.";
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    let content = Array.isArray(data) ? data[0].generated_text : data.generated_text;
    
    if (content && content.includes('[/INST]')) {
      content = content.split('[/INST]')[1].trim();
    }
    
    return content || "Mission Control: Response signal received but empty.";

  } catch (error) {
    console.error('Chatbot Link Error:', error);
    
    // 4. POWERFUL FALLBACK: If API is blocked by CORS/Network, use local logic to still answer!
    const query = messages[messages.length - 1].content.toLowerCase();
    
    if (query.includes('where') || query.includes('location')) {
      return `[Local Intelligence] The ISS is currently at Latitude ${dashboardContext.issPosition?.latitude.toFixed(2)}, Longitude ${dashboardContext.issPosition?.longitude.toFixed(2)} over ${dashboardContext.nearestPlace}.`;
    }
    if (query.includes('speed') || query.includes('velocity') || query.includes('fast')) {
      return `[Local Intelligence] The ISS is maintaining a constant orbital velocity of 27,600 km/h.`;
    }
    if (query.includes('news') || query.includes('latest') || query.includes('happen')) {
      return `[Local Intelligence] Latest mission report: ${dashboardContext.news?.[0]?.title || 'No new intelligence available.'}`;
    }
    if (query.includes('hi') || query.includes('hello')) {
      return "Mission Control: Link established. I am currently running on local backup intelligence due to network interference. I can still answer questions about ISS location, speed, and news.";
    }

    return "Mission Control: Telemetry link blocked by browser security. I am available via local backup for location, speed, and news queries.";
  }
};
