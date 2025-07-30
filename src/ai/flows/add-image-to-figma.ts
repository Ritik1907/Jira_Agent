
'use server';
/**
 * @fileOverview A flow to upload an image to a Figma file.
 *
 * - addImageToFigma - Handles the image upload process.
 * - AddImageToFigmaInput - The input type for the addImageToFigma function.
 * - AddImageToFigmaOutput - The return type for the addImageToFigma function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import credentials from '@/lib/figma-jira-credentials.json';
import { randomUUID } from 'crypto';

const AddImageToFigmaInputSchema = z.object({
  imageUrl: z.string().describe("The image to upload, as a data URI."),
});
export type AddImageToFigmaInput = z.infer<typeof AddImageToFigmaInputSchema>;

const AddImageToFigmaOutputSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  fileUrl: z.string().optional(),
  lastUploadedNodeId: z.string().optional(),
});
export type AddImageToFigmaOutput = z.infer<typeof AddImageToFigmaOutputSchema>;

export async function addImageToFigma(input: AddImageToFigmaInput): Promise<AddImageToFigmaOutput> {
  return addImageToFigmaFlow(input);
}

// Helper to convert data URI to ArrayBuffer
async function dataUriToUint8Array(dataURI: string) {
    const response = await fetch(dataURI);
    const blob = await response.blob();
    return new Uint8Array(await blob.arrayBuffer());
}

const figmaApiRequest = async (method: 'GET' | 'POST', apiKey: string, url: string, body?: object) => {
    const response = await fetch(url, {
        method,
        headers: {
            'X-Figma-Token': apiKey,
            ...(body && { 'Content-Type': 'application/json' }),
        },
        ...(body && { body: JSON.stringify(body) }),
    });
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Figma API Error (${response.status}): ${errorText}`);
    }
    // Handle cases with no JSON response body (like a 204 No Content)
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return response.json();
    }
    return {};
}

const addImageToFigmaFlow = ai.defineFlow(
  {
    name: 'addImageToFigmaFlow',
    inputSchema: AddImageToFigmaInputSchema,
    outputSchema: AddImageToFigmaOutputSchema,
  },
  async ({ imageUrl }) => {
    const { FIGMA_API_KEY, FIGMA_FILE_KEY } = credentials;
    if (!FIGMA_API_KEY || !FIGMA_FILE_KEY) {
      throw new Error('Missing Figma API Key or File Key in credentials.');
    }
    
    try {
        // Step 1: Get the upload URL for our image from Figma
        // This is a POST request to tell Figma we want to upload an image.
        const getImageUploadUrl = `https://api.figma.com/v1/files/${FIGMA_FILE_KEY}/images`;
        const { images: imageUploadData } = await figmaApiRequest('POST', FIGMA_API_KEY, getImageUploadUrl, {
            format: 'PNG',
            contents_only: true,
        });

        // The API returns a map of image refs to upload URLs. We only asked for one.
        const imageRef = Object.keys(imageUploadData)[0];
        const uploadUrl = imageUploadData[imageRef];

        if (!uploadUrl) {
            throw new Error("Figma did not provide an image upload URL.");
        }

        // Step 2: Upload the actual image data to the URL Figma gave us
        const imageBytes = await dataUriToUint8Array(imageUrl);
        await fetch(uploadUrl, {
            method: 'PUT',
            headers: { 'Content-Type': 'image/png' },
            body: imageBytes,
        });

        // Step 3: Get the document to find the first page
        const fileUrl = `https://api.figma.com/v1/files/${FIGMA_FILE_KEY}`;
        const fileData = await figmaApiRequest('GET', FIGMA_API_KEY, fileUrl);
        const firstPageNodeId = fileData.document.children[0]?.id;

        if (!firstPageNodeId) {
            throw new Error("Could not find a page in the Figma file to add the image to.");
        }

        // Step 4: Create a rectangle on the canvas and apply the uploaded image as its fill
        const postContentUrl = `https://api.figma.com/v1/files/${FIGMA_FILE_KEY}/nodes`;
        const nodeId = randomUUID();
        const result = await figmaApiRequest('POST', FIGMA_API_KEY, postContentUrl, {
            nodes: [{
                id: nodeId,
                type: 'RECTANGLE',
                x: 0,
                y: 0,
                width: 1024,
                height: 576,
                fills: [{
                    type: 'IMAGE',
                    imageRef,
                    scaleMode: 'FIT',
                }],
            }],
            parent: firstPageNodeId,
        });
        
        const lastUploadedNodeId = result.nodes?.[nodeId]?.id;

        return {
            success: true,
            message: 'Image successfully uploaded and added to your Figma file!',
            fileUrl: `https://www.figma.com/file/${FIGMA_FILE_KEY}/`,
            lastUploadedNodeId: lastUploadedNodeId,
        };

    } catch (e) {
        const error = e instanceof Error ? e.message : 'An unknown error occurred.';
        console.error("Figma Upload Flow Error:", e);
        return {
            success: false,
            message: `Failed to upload to Figma. ${error}`,
        };
    }
  }
);
