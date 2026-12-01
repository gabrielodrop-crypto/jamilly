export type CustomerReview = {
  id: string
  name: string
  rating: 1 | 2 | 3 | 4 | 5
  text: string
  date?: string
  source?: string
  photoUrl?: string
}

export const customerReviews: CustomerReview[] = []
