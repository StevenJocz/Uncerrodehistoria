export function validatePost(input: Record<string, unknown>): { slug: string; title: string; date: string; image: string | null; paragraphs: string[]; categories: string[]; excerpt: string };
