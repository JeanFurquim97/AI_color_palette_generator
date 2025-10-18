import { GoogleGenAI, Type } from '@google/genai';
import { PaletteResponse } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const schema = {
  type: Type.OBJECT,
  properties: {
    colors: {
      type: Type.ARRAY,
      description: 'An array of color strings in hexadecimal format.',
      items: {
        type: Type.STRING,
        description: 'A color in hexadecimal format (e.g., "#RRGGBB").',
      },
    },
  },
  required: ['colors'],
};

export const generateColorPalette = async (
  prompt: string,
  numColors: number,
): Promise<string[]> => {
  try {
    const modelPrompt = `
      Based on the following description, generate a beautiful and aesthetically pleasing color palette.
      Description: "${prompt}"
      Number of colors: ${numColors}
      The colors must work well together.
      Return ONLY the JSON object with an array of hexadecimal color strings.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-lite',
      contents: modelPrompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: schema,
      },
    });

    const jsonText = response.text.trim();
    const parsedResponse: PaletteResponse = JSON.parse(jsonText);

    if (
      parsedResponse.colors &&
      Array.isArray(parsedResponse.colors) &&
      parsedResponse.colors.length > 0
    ) {
      return parsedResponse.colors;
    } else {
      throw new Error(
        'Invalid response format from API. The AI did not return the expected color data.',
      );
    }
  } catch (error) {
    console.error('Error generating color palette:', error);
    if (error instanceof Error) {
      throw new Error(`Failed to generate color palette: ${error.message}`);
    }
    throw new Error(
      'An unknown error occurred while generating the color palette. Please try again.',
    );
  }
};
