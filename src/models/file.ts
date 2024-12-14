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

export function dataURItoFile(base64: string, fileName: string): File {
  const arr = base64.split(',');
  const mime = arr[0]!.match(/:(.*?);/)![1]; // Extract MIME type
  const bstr = atob(arr[1]); // Decode base64 string
  let n = bstr.length;
  const u8arr = new Uint8Array(n);

  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }

  return new File([u8arr], fileName, { type: mime });
}
