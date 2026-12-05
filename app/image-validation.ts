export const MAX_IMAGE_BYTES = 20 * 1024 * 1024;

function matchesBytes(bytes: Uint8Array, prefix: number[], offset = 0): boolean {
  if (bytes.length < offset + prefix.length) return false;
  return prefix.every((b, i) => bytes[offset + i] === b);
}

/** Identify raster image format from file magic bytes; returns null for non-images or SVG. */
export function detectImageType(bytes: Uint8Array): string | null {
  if (matchesBytes(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "image/png";
  if (matchesBytes(bytes, [0xff, 0xd8, 0xff])) return "image/jpeg";
  if (
    matchesBytes(bytes, [0x52, 0x49, 0x46, 0x46]) &&
    matchesBytes(bytes, [0x57, 0x45, 0x42, 0x50], 8)
  ) {
    return "image/webp";
  }
  if (matchesBytes(bytes, [0x42, 0x4d])) return "image/bmp";
  if (
    matchesBytes(bytes, [0x49, 0x49, 0x2a, 0x00]) ||
    matchesBytes(bytes, [0x4d, 0x4d, 0x00, 0x2a])
  ) {
    return "image/tiff";
  }
  if (
    matchesBytes(bytes, [0x47, 0x49, 0x46, 0x38, 0x37, 0x61]) ||
    matchesBytes(bytes, [0x47, 0x49, 0x46, 0x38, 0x39, 0x61])
  ) {
    return "image/gif";
  }
  return null;
}

export async function validateImageFile(file: File): Promise<string | null> {
  if (file.size === 0) return "The selected file is empty.";
  if (file.size > MAX_IMAGE_BYTES) return "File exceeds the 20 MB size limit.";

  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  if (!detectImageType(header)) {
    return "Unsupported or invalid image file. Please upload a PNG, JPG, WEBP, BMP, TIFF, or GIF.";
  }
  return null;
}
