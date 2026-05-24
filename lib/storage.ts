export async function uploadProductImage(file: File): Promise<string> {
  return URL.createObjectURL(file);
}

export async function uploadCategoryImage(file: File): Promise<string> {
  return URL.createObjectURL(file);
}

export async function deleteImage(imageUrl: string): Promise<void> {
  return;
}
