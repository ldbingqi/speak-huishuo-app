
import { GoogleGenAI, Type } from "@google/genai";

// Always use const ai = new GoogleGenAI({apiKey: import.meta.env.VITE_GEMINI_API_KEY});
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

/**
 * 为单词记忆模式生成例句和深度解析
 */
export async function getWordStudyDetails(spelling: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `For the English word "${spelling}", provide:
    1. A simple example sentence (English and Chinese translation).
    2. A short mnemonic tip or usage note in Chinese.
    Return as JSON.`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          sentence: { type: Type.STRING },
          translation: { type: Type.STRING },
          tip: { type: Type.STRING }
        },
        required: ['sentence', 'translation', 'tip']
      }
    }
  });

  try {
    return JSON.parse(response.text || '{}');
  } catch (e) {
    return { sentence: "Example loading failed.", translation: "加载失败", tip: "无提示" };
  }
}

/**
 * 评估用户的造句
 */
export async function evaluateSentence(word: string, sentence: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `User is learning the word "${word}". They wrote this sentence: "${sentence}".
    Evaluate it for grammar, naturalness, and correct word usage.
    Return as JSON.`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER, description: "0-100" },
          isCorrect: { type: Type.BOOLEAN },
          feedback: { type: Type.STRING, description: "Chinese explanation of what was good or wrong." },
          betterVersion: { type: Type.STRING, description: "A more natural way a native speaker would say it." }
        },
        required: ['score', 'isCorrect', 'feedback', 'betterVersion']
      }
    }
  });

  try {
    return JSON.parse(response.text || '{}');
  } catch (e) {
    return { score: 0, isCorrect: false, feedback: "AI 评估暂时不可用", betterVersion: "" };
  }
}

/**
 * 根据用户描述生成高中低三档难度的对话场景
 */
export async function generateScenariosFromPrompt(prompt: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Based on this user request: "${prompt}", generate 3 English conversation practice scenarios at different levels (Easy, Normal, Hard).
    Each scenario should have:
    - title (Chinese)
    - enTitle (English)
    - intro (Chinese, describing the goal)
    - firstMsg (The first sentence from AI)
    - targetCount (Integer, e.g., 10-20)
    - phases (Array of 3 stages, each with keywords and a reference sentence)
    Return as JSON array of 3 objects.`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            en: { type: Type.STRING },
            diff: { type: Type.STRING, description: 'One of: Easy, Normal, Hard' },
            intro: { type: Type.STRING },
            firstMsg: { type: Type.STRING },
            targetCount: { type: Type.NUMBER },
            phases: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
                  reference: { type: Type.STRING }
                },
                required: ['keywords', 'reference']
              }
            }
          },
          required: ['title', 'en', 'diff', 'intro', 'firstMsg', 'targetCount', 'phases']
        }
      },
      systemInstruction: "You are an expert English curriculum designer. Create realistic, helpful, and culturally accurate dialogues for Chinese learners.",
    }
  });

  try {
    return JSON.parse(response.text || '[]');
  } catch (e) {
    console.error("Failed to parse AI scenarios", e);
    return [];
  }
}

export async function getScenarioResponse(scenario: string, history: { role: string, text: string }[]) {
  const contents = history.map(h => ({
    role: h.role === 'user' ? 'user' : 'model',
    parts: [{ text: h.text }]
  }));

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: contents as any,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          text: { type: Type.STRING },
          isComplete: { type: Type.BOOLEAN },
          vocabularyScore: { type: Type.NUMBER, description: 'Evaluate usage of words, variety, and difficulty (0-100).' },
          grammarScore: { type: Type.NUMBER, description: 'Evaluate grammatical accuracy, tense usage (0-100).' },
          wordHints: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                word: { type: Type.STRING },
                translation: { type: Type.STRING }
              },
              required: ['word', 'translation']
            }
          }
        },
        required: ['text', 'isComplete', 'wordHints', 'vocabularyScore', 'grammarScore']
      },
      systemInstruction: `You are an AI English tutor in roleplay: ${scenario}.
      Rules:
      1. Keep responses under 20 words.
      2. vocabularyScore: Higher if user uses more varied/relevant words.
      3. grammarScore: Deduct points for obvious errors (e.g. subject-verb agreement).
      4. Completion Rule: Only set isComplete true if user says goodbye or explicitly ends.`,
    }
  });

  return JSON.parse(response.text || '{"text": "", "isComplete": false, "wordHints": [], "vocabularyScore": 80, "grammarScore": 80}');
}

export async function getWordDetails(spelling: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Provide IPA, Chinese meaning, and part of speech (shortened like n., v., adj.) for the English word: "${spelling}". Return JSON.`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          phonetic: { type: Type.STRING },
          meaning: { type: Type.STRING },
          partOfSpeech: { type: Type.STRING, description: "Common part of speech, e.g., n., v., adj." }
        },
        required: ['phonetic', 'meaning', 'partOfSpeech']
      }
    }
  });
  return JSON.parse(response.text || '{}');
}

export async function getExplanation(query: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Explain the following English learning concept in Chinese: ${query}`,
    config: {
      temperature: 0.7,
      systemInstruction: "You are a professional English teacher helping Chinese students.",
    }
  });
  return response.text;
}
