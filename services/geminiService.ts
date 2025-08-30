
import { GoogleGenAI, Modality } from "@google/genai";
import { ImageFile } from "../types";

export async function generateVirtualTryOnImage(personFile: ImageFile, outfitFile: ImageFile, additionalPrompt: string): Promise<string | null> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

    if (!personFile.base64 || !outfitFile.base64) {
        throw new Error("Both person and outfit images must be provided in base64 format.");
    }
    
    // Gemini API expects base64 string without the data URI prefix
    const personImageBase64 = personFile.base64.split(',')[1];
    const outfitImageBase64 = outfitFile.base64.split(',')[1];

    if (!personImageBase64 || !outfitImageBase64) {
        throw new Error("Invalid base64 image format.");
    }

    const personImagePart = {
        inlineData: {
            data: personImageBase64,
            mimeType: personFile.mimeType,
        },
    };

    const outfitImagePart = {
        inlineData: {
            data: outfitImageBase64,
            mimeType: outfitFile.mimeType,
        },
    };

    let promptText = `You are an expert fashion stylist and photo editor. Your task is to perform a virtual try-on. Use the first image, which contains a person, as the base model. Use the second image, which contains a clothing item, as the outfit. Generate a new, photorealistic image where the person from the first image is wearing the outfit from the second image. Preserve the person's pose, face, body shape, and the original background. The lighting on the new outfit should match the lighting of the original scene. Only output the final edited image part. Do not output any text.`;

    if (additionalPrompt) {
        promptText += `\n\nAdditional instructions: ${additionalPrompt}`;
    }

    const textPart = {
        text: promptText,
    };

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: {
                parts: [personImagePart, outfitImagePart, textPart],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        if (response.candidates && response.candidates[0] && response.candidates[0].content && response.candidates[0].content.parts) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    return part.inlineData.data;
                }
            }
        }
        
        // If no image part is found
        return null;
        
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate image with Gemini API.");
    }
}