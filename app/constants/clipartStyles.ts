export const CLIPART_STYLE_ORDER = [
  'cartoon',
  'flat',
  'anime',
  'pixel',
  'sketch',
] as const;

export type ClipartStyleId = (typeof CLIPART_STYLE_ORDER)[number];

export const CLIPART_STYLE_LABEL: Record<ClipartStyleId, string> = {
  cartoon: 'Cartoon',
  flat: 'Flat illustration',
  anime: 'Anime',
  pixel: 'Pixel art',
  sketch: 'Sketch',
};

/** Demo outputs per style (replace with real URLs from your API). */
export const MOCK_RESULT_BY_STYLE: Record<ClipartStyleId, string> = {
  cartoon:
    'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop',
  flat:
    'https://images.unsplash.com/photo-1553356084-58ef4a67b2a7?w=800&auto=format&fit=crop',
  anime:
    'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop',
  pixel:
    'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop',
  sketch:
    'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800&auto=format&fit=crop',
};

export function isClipartStyleId(id: string): id is ClipartStyleId {
  return (CLIPART_STYLE_ORDER as readonly string[]).includes(id);
}
