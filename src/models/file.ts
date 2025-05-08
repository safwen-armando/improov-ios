export interface IFile {
  id: number;
  type: string;
  name: string;
  path: string;
  extension: string;
  size: string;
}

export interface IImageObject {
  name: string;
  dataUrl: string;
}

export interface TempFile {
  name: string;
  path: string;
  type: string;
  size: number;
  progress?: number;
  error?: string;
}

export function filesToFormData(images: File[], name: string = 'files', formData?: FormData): FormData {
  formData ??= new FormData();
  images.forEach((file) => formData.append(`${name}[]`, file));

  return formData;
}

export async function blobFromUrl(blobUrl: string): Promise<Blob> {
  return await (await fetch(blobUrl)).blob();
}

export function blobToDataURL(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export function dataURItoFile(base64String: string, filename: string): File {
  // Extract MIME type from Base64 string (if available)
  const mimeType = base64String.match(/^data:(.*?);base64/)?.[1] || 'application/octet-stream';
  // Remove data URL prefix (if present)
  const base64Data = base64String.includes(',') ? base64String.split(',')[1] : base64String;

  try {
    // Convert Base64 to binary
    const binaryString = atob(base64Data);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    return new File([bytes], filename, { type: mimeType });
  } catch (error) {
    throw new Error(`Failed to convert Base64 to File: ${error instanceof Error ? error.message : String(error)}`);
  }
}
