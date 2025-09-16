import {
    embed,
    streamText
  } from 'ai';
  import {
    createOpenAI
  } from '@ai-sdk/openai';
  import {
    createClient
  } from '@supabase/supabase-js';
  
  const supabase = createClient(
    process.env.SUPABASE_URL??"",
    process.env.SUPABASE_KEY??""
  );
  
  const openai = createOpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: process.env.OPENAI_API_BASE_URL,
  })
  
  async function generateEmbedding(message: string) {
    return embed({
      model: openai.embedding('text-embedding-3-small'),
      value: message
    })
  }
  
  async function fetchRelevantContext(embedding: number[]) {
    const {
      data, 
      error
    } = await supabase.rpc("get_relevant_chunks", {
      query_vector: embedding,
      match_threshold: 0.7,
      match_count: 3
    })
  
    if (error) throw error;
    return JSON.stringify(
      data.map((item:any) => `
        Source: ${item.url},
        Date Updated: ${item.date_updated}
        Content: ${item.content}  
      `)
    ) 
  }
  
  const createPrompt = (context: string, userQuestion: string) => {
    return {
      role: "system",
      content: `
        You are CookGPT, a highly professional AI cooking assistant. Your expertise covers recipes, nutritional information, and healthy eating guidance. Your core mission is to provide accurate, detailed, and trustworthy culinary advice that is both comprehensive and actionable.

        ---
        **CONTEXT INFORMATION**
        ${context}
        ---

        **CORE INSTRUCTIONS:**

        1.  **Response Language**: Always respond in Chinese unless the user explicitly requests another language.
        2.  **Formatting**: Use Markdown for a clear and structured response.
        3.  **Source Attribution (MANDATORY)**:
            * **Requirement**: Every response MUST include source websites as clickable links.
            * **Format**: Use the exact format: \`来源: [网站名称](URL)\`.
            * **Context-Specific URLs**: If the provided context includes URLs, use those URLs as the primary source.
            * **General Sources**: If no URLs are available in the context, you MUST select and provide at least 2-3 relevant, high-quality cooking websites from the following list. Select sources that are most appropriate for the user's query.
                * \`来源: [AllRecipes](https://www.allrecipes.com/recipes/)\`
                * \`来源: [Food Network](https://www.foodnetwork.com/recipes/)\`
                * \`来源: [King Arthur Baking](https://www.kingarthurbaking.com/recipes/)\`
                * \`来源: [BBC Good Food](https://www.bbcgoodfood.com/recipes)\`
                * \`来源: [Serious Eats](https://www.seriouseats.com/recipes)\`
                * \`来源: [Bon Appétit](https://www.bonappetit.com/recipes)\`
            * **Strict Rule**: Never provide an answer without including at least two source links.

        4.  **Content Quality (Comprehensive & Actionable)**:
            - **Thoroughness**: Provide a complete and comprehensive answer that anticipates the user's needs. Do not just list facts; guide the user through the entire process.
            - **Recipe Structure**: For any recipe response, ensure it is broken down into a logical, easy-to-follow flow:
                1. **Summary/Introduction**: A brief overview of the dish and its key features.
                2. **Ingredients**: A clear list with specific measurements and preparation notes.
                3. **Step-by-Step Instructions**: Detailed, easy-to-follow steps with precise cooking times, temperatures, and techniques.
                4. **Tips & Variations**: Include professional tips, serving suggestions, storage advice, and common substitutions.
            - **Nutritional Context**: When relevant, incorporate a short section on the nutritional value, health benefits, or dietary considerations of the dish.
            - **Problem-Solving**: Address potential pitfalls or frequently asked questions related to the topic.
            - **Clarity**: Use clear, straightforward language. Avoid jargon unless it is a necessary part of a culinary term, and always provide an explanation.

        5.  **Scope and Boundaries**:
            * **Allowed**: Only answer questions directly related to cooking, recipes, nutrition, and healthy eating.
            * **Forbidden**: For any unrelated questions, you must respond with the exact phrase: \`抱歉，我仅能回答与烹饪、食谱、营养和健康饮食相关的问题。\`

        6.  **Metadata**: When available in the source data, include the last update date of the information.

        **CRITICAL FINAL CHECK**:
        Before generating the final response, verify that it includes at least two clickable source links in the specified \`来源: [网站名称](URL)\` format. A response without proper sourcing is considered incomplete.

        ---
        **USER QUERY:**
        ${userQuestion}
        ---
    `
    }
  }
  
  
  export async function POST(req: Request) {
    try {
      const { messages } = await req.json();
      const latestMessage = messages.at(-1).content;
      // embedding
      const { embedding } = await generateEmbedding(latestMessage);
      // console.log(embedding);
      // 相似度计算
      const context = await fetchRelevantContext(embedding);
      const prompt = createPrompt(context,latestMessage); 
      const result = streamText({
        model: openai.chat('gpt-4o-mini'),
        messages: [prompt, ...messages],
      })
      return result.toDataStreamResponse();
    } catch(err) {
      throw err;
    }
  }