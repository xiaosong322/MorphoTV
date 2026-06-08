import type { AIModel } from "@/types/shared";

/**
 * Get the currently selected AI model from localStorage.
 */
export function getSelectedAIModel(): AIModel | null {
  const selectedModelId = localStorage.getItem("tg_selected_model");
  const savedModels = localStorage.getItem("ai_models");
  if (!selectedModelId || !savedModels) return null;

  const models: AIModel[] = JSON.parse(savedModels);
  return models.find((model) => model.id === selectedModelId) || null;
}

/**
 * Get the AI model API configuration from localStorage.
 */
export function getAIModelConfig(): { apiUrl: string | null; apiKey: string | null } {
  const apiUrl = localStorage.getItem("ai_api_url");
  const apiKey = localStorage.getItem("ai_api_key");
  return { apiUrl, apiKey };
}

/**
 * Extract JSON from a string that may be wrapped in markdown code fences.
 */
export function extractJson(text: string): unknown {
  const jsonRegex = /```(?:json)?\n?([\s\S]*?)\n?```/i;
  const match = text.match(jsonRegex);
  if (match && match[1]) {
    try {
      return JSON.parse(match[1].trim());
    } catch (error) {
      console.error("JSON 解析失败:", error);
      return null;
    }
  } else {
    try {
      return JSON.parse(text);
    } catch (error) {
      console.error("JSON 解析失败:", error);
      return null;
    }
  }
}
