import { GoogleGenAI } from "@google/genai";
import { StyleOption, StyleCategory } from "../types";

// Helper to strip the "data:image/..." prefix for the API
const stripBase64Header = (base64: string): string => {
  return base64.split(',')[1];
};

export const generateStylePreview = async (
  userImageBase64: string,
  category: StyleCategory,
  styleOption: StyleOption | null,
  referenceImageBase64: string | null,
  customDescription: string | null
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please set REACT_APP_GEMINI_API_KEY.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Using gemini-2.5-flash-image for high capability image editing
  const modelName = 'gemini-2.5-flash-image';

  const userImagePart = {
    inlineData: {
      mimeType: 'image/jpeg', 
      data: stripBase64Header(userImageBase64)
    }
  };

  let prompt = "";
  const parts: any[] = [userImagePart];

  // COMMON INSTRUCTION FOR ALL PROMPTS
  const strictOutput = "Output ONLY the generated image. Do not provide any text, chat, or explanations.";

  // OPTION 1: USER UPLOADED REFERENCE IMAGE
  if (referenceImageBase64) {
    const referenceImagePart = {
      inlineData: {
        mimeType: 'image/jpeg',
        data: stripBase64Header(referenceImageBase64)
      }
    };
    parts.push(referenceImagePart);

    if (category === StyleCategory.HAIR) {
      prompt = `
        Generate a photorealistic image of the person in the first image wearing the hairstyle shown in the second image.
        
        REQUIREMENTS:
        - Replace the hair in the first image with the EXACT hairstyle from the second image (Reference).
        - Match the length, volume, texture, parting, and styling of the reference exactly.
        - The user's face (eyes, nose, mouth, unique features, skin tone) must remain EXACTLY the same.
        - Ensure the new hairstyle fits the user's head shape naturally.
        - ${strictOutput}
      `;
    } else if (category === StyleCategory.BEARD) {
      prompt = `
        Generate a photorealistic image of the person in the first image wearing the beard style shown in the second image.
        
        REQUIREMENTS:
        - Apply the beard style from the second image to the user in the first image.
        - Match the density, shape, and cut of the reference beard exactly.
        - Do not change the user's upper face (eyes, nose, forehead).
        - Align the new beard with the user's jawline realistically.
        - ${strictOutput}
      `;
    } else if (category === StyleCategory.HAIR_COLOR) {
      prompt = `
        Generate a photorealistic image of the person in the first image with their hair dyed to match the color in the second image.
        
        REQUIREMENTS:
        - Sample the color from the second image and apply it to the hair in the first image.
        - Do not change the hairstyle or cut of the first image. Only change the pigment.
        - Keep the natural highlights and shadows of the original hair.
        - ${strictOutput}
      `;
    }
  } 
  // OPTION 2: USER TYPED DESCRIPTION
  else if (customDescription) {
     if (category === StyleCategory.HAIR) {
      prompt = `
        Generate a photorealistic image of the person in the input image with a new hairstyle: "${customDescription}".
        
        REQUIREMENTS:
        - Completely replace the current hair with the described style.
        - The face MUST remain recognizable as the original user.
        - Ensure the full hair is visible in the frame.
        - Photorealistic quality.
        - ${strictOutput}
      `;
    } else if (category === StyleCategory.BEARD) {
      prompt = `
        Generate a photorealistic image of the person in the input image with this beard style: "${customDescription}".
        
        REQUIREMENTS:
        - Apply the described beard style realistically.
        - Ensure clean lines and realistic hair texture.
        - Do not alter the upper face.
        - ${strictOutput}
      `;
    } else if (category === StyleCategory.HAIR_COLOR) {
      prompt = `
        Generate a photorealistic image of the person in the input image with their hair dyed to: "${customDescription}".
        
        REQUIREMENTS:
        - Change the hair color to match the description exactly.
        - Maintain the original hairstyle and cut.
        - Ensure natural lighting and reflections on the hair.
        - ${strictOutput}
      `;
    }
  }
  // OPTION 3: PRESET STYLE SELECTED
  else if (styleOption) {
    if (category === StyleCategory.HAIR) {
      prompt = `
        Generate a photorealistic image of the person in the input image with this specific hairstyle: "${styleOption.description}".
        
        REQUIREMENTS:
        - Replace the current hair completely with the described style.
        - The face must remain EXACTLY the same.
        - Ensure the hair looks real and fits the head shape.
        - ${strictOutput}
      `;
    } else if (category === StyleCategory.BEARD) {
      prompt = `
        Generate a photorealistic image of the person in the input image with this beard style: "${styleOption.description}".
        
        REQUIREMENTS:
        - Apply the beard style accurately to the jawline.
        - The beard must look like it is growing out of the user's skin.
        - Do not change other facial features.
        - ${strictOutput}
      `;
    } else if (category === StyleCategory.HAIR_COLOR) {
      prompt = `
        Generate a photorealistic image of the person in the input image with their hair dyed to: "${styleOption.description}".
        
        REQUIREMENTS:
        - Change the hair color to "${styleOption.description}".
        - Do not change the hair shape or length.
        - ${strictOutput}
      `;
    }
  } else {
    throw new Error("No style selected.");
  }

  // Add prompt to parts
  parts.push({ text: prompt });

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: { parts: parts }
    });

    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      const content = candidates[0].content;
      if (content && content.parts) {
        // Iterate to find the image part
        for (const part of content.parts) {
           if (part.inlineData && part.inlineData.data) {
             return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
           }
        }
      }
    }
    
    // If we reach here, no image was found in the response.
    // We log the text response to help understand why (e.g., safety refusal or chatty model).
    console.warn("Gemini Response without image:", response);
    const textResponse = response.text || "No text returned";
    
    // Check if it's a safety issue which might result in empty candidates but usually handled by error catch
    // If it's a chatty response, we throw a specific error.
    throw new Error(`The AI responded with text instead of an image: "${textResponse.substring(0, 100)}..."`);

  } catch (err: any) {
    console.error("Gemini API Error:", err);
    throw new Error(err.message || "Failed to generate style preview.");
  }
};