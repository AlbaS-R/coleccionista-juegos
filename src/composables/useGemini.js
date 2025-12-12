import { ref } from "vue";
import { GoogleGenerativeAI } from "@google/generative-ai";


const GEMINI_KEY = import.meta.env.VITE_GEMINI_KEY;
if (!GEMINI_KEY) {
  console.error("GEMINI_KEY no definida. La IA no funcionarà.");
}
const genAI = new GoogleGenerativeAI(GEMINI_KEY);

export const useGemini = () => {
  const aiResponse = ref("");
  const isGenerating = ref(false);
  const error = ref(ref(null));

  const generateCreativeText = async (itemName) => {
    isGenerating.value = true;
    error.value = null;
    aiResponse.value = "";

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

      const prompt = `Escriu una dada curiosa (trivia) o una breu descripcó de "${itemName}". Màxim 40 paraules.`;

      const result = await model.generateContent(prompt);
      const response = result.response;
      aiResponse.value = response.text();
    } catch (e) {
      console.error("Error Gemini:", e);
      error.value = "La IA no està disponible o la clau és incorrecta.";
    } finally {
      isGenerating.value = false;
    }
  };

  return { aiResponse, isGenerating, error, generateCreativeText };
};
