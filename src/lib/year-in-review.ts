import { getCollection } from 'astro:content';

export async function getYearReviews() {
  const reviews = await getCollection('yearInReview');
  return reviews.map(review => {
    const year = /^year-in-review-(\d{4})$/.exec(review.id)?.[1];
    if (!year) {
      throw new Error(`Invalid yearly reflection filename: ${review.id}.md. Use year-in-review-YYYY.md.`);
    }
    return { year, review };
  }).sort((a, b) => b.year.localeCompare(a.year));
}
