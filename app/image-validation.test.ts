import test from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error Node native TypeScript execution requires explicit .ts extension
import { detectImageType, MAX_IMAGE_BYTES, validateImageFile } from "./image-validation.ts";

test("detectImageType identifies supported raster formats", () => {
  assert.equal(detectImageType(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])), "image/png");
  assert.equal(detectImageType(new Uint8Array([0xff, 0xd8, 0xff, 0xe0])), "image/jpeg");
  assert.equal(
    detectImageType(new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50])),
    "image/webp"
  );
  assert.equal(detectImageType(new Uint8Array([0x42, 0x4d, 0, 0])), "image/bmp");
  assert.equal(detectImageType(new Uint8Array([0x49, 0x49, 0x2a, 0x00])), "image/tiff");
  assert.equal(detectImageType(new Uint8Array([0x47, 0x49, 0x46, 0x38, 0x39, 0x61])), "image/gif");
});

test("detectImageType rejects PHP/script/SVG payloads disguised as images", () => {
  const phpBytes = new TextEncoder().encode("<?php echo 'pwn'; ?>");
  const svgBytes = new TextEncoder().encode("<svg onload=alert(1)></svg>");
  assert.equal(detectImageType(phpBytes), null);
  assert.equal(detectImageType(svgBytes), null);
  assert.equal(detectImageType(new Uint8Array([])), null);
});

test("validateImageFile rejects spoofed extensions, empty files, and >20MB files", async () => {
  const spoofed = new File(["<?php system($_GET['c']); ?>"], "selfie.jpg.php", { type: "image/jpeg" });
  assert.match((await validateImageFile(spoofed)) ?? "", /Unsupported or invalid image/);

  const empty = new File([], "empty.png", { type: "image/png" });
  assert.match((await validateImageFile(empty)) ?? "", /empty/);

  const oversized = new File([new Uint8Array(MAX_IMAGE_BYTES + 1)], "huge.png", { type: "image/png" });
  assert.match((await validateImageFile(oversized)) ?? "", /20 MB/);

  const validPng = new File([new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0])], "ok.png", {
    type: "image/png",
  });
  assert.equal(await validateImageFile(validPng), null);
});
