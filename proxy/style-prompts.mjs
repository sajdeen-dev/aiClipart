/** Base prompts for lucataco/realistic-vision-v5-img2img (img2img + strength). */

export const STYLE_PROMPTS = {
  cartoon:
    'portrait as professional clipart, bold clean cartoon lines, flat cel shading, expressive but simple features, same person identity and pose, sticker-like vector art look, soft white studio background',
  flat:
    'flat illustration portrait, modern corporate vector style, geometric simplification, limited harmonious color palette, clean shapes, same identity, minimal texture, clipart for presentation graphics',
  anime:
    'anime portrait, crisp lineart, cel shaded skin and hair, large expressive eyes in anime proportion but keep recognizable identity, high quality key visual style',
  pixel:
    'pixel art portrait, 64px inspired chunky pixels visible, limited 16-color palette, readable facial features, retro game sprite style, same identity',
  sketch:
    'clean pencil sketch portrait, confident contour lines, light hatching only, outline-focused clipart sketch, white paper feel, same identity and pose',
};

export const DEFAULT_NEGATIVE =
  'disfigured, deformed, extra limbs, bad anatomy, blurry, noisy, watermark, text, lowres, oversaturated, photo artifacts, ugly';
