import OpenAI from "openai"; // Не забудь додати імпорт, якщо це буде окремий файл

export async function generateOutlawImage(imagePrompt) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const response = await openai.images.generate({
    model: "dall-e-3",
    prompt: `${imagePrompt}. Style: sepia-toned daguerreotype portrait, 
             1880s photography, grainy texture, vignette edges, 
             high contrast, authentic Wild West aesthetic. 
             NO modern elements.`,
    size: "1024x1024",
    quality: "standard",
    n: 1,
  });

  return response.data[0].url;
}