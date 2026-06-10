export async function fetchImage(postcode: string) {
  const normalized = postcode.replace(/\s+/g, '').toUpperCase();
  // Placeholder satellite image service.
  return `https://placehold.co/1024x512?text=Lawn+${normalized}`;
}
