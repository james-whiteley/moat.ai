import { prisma } from './db';
import { fetchImage } from './satellite';
import { estimateLawnArea } from './ai';
import { calculatePrice } from './pricing';
import { getActiveContractorProfile } from './contractors';

export async function generateQuote(postcode: string, contractorId?: string) {
  const normalizedPostcode = postcode.trim().toUpperCase();
  const contractor = contractorId
    ? await prisma.contractorProfile.findUnique({ where: { id: contractorId } })
    : await getActiveContractorProfile();

  if (!contractor) {
    throw new Error('No contractor pricing configuration found.');
  }

  const imageUrl = await fetchImage(normalizedPostcode);
  const lawnAreaSqM = await estimateLawnArea(imageUrl);
  const estimatedPrice = calculatePrice(lawnAreaSqM, {
    baseFee: contractor.baseFee,
    pricePerSqM: contractor.pricePerSqM,
    difficultyMultiplierOvergrown: contractor.difficultyMultiplierOvergrown,
    difficultyMultiplierObstructed: contractor.difficultyMultiplierObstructed,
  });

  const quote = await prisma.quote.create({
    data: {
      contractorId: contractor.id,
      postcode: normalizedPostcode,
      lawnAreaSqM,
      finalPrice: estimatedPrice,
      rawImageUrl: imageUrl,
    },
  });

  return {
    quoteId: quote.id,
    imageUrl: quote.rawImageUrl,
    lawnAreaSqM: quote.lawnAreaSqM,
    estimatedPrice: quote.finalPrice,
  };
}
