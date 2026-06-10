import type { Review } from '@/types';

export const mockReviews: Record<string, Review[]> = {
  'tt0111161': [ // The Shawshank Redemption
    {
      id: '1',
      imdbId: 'tt0111161',
      userId: 'user-1',
      username: 'movie_lover',
      content: 'This is an absolute masterpiece. The story, acting, and cinematography are all top-notch. Morgan Freeman and Tim Robbins deliver incredible performances. One of the best films ever made.',
      rating: 5,
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '2',
      imdbId: 'tt0111161',
      userId: 'user-2',
      username: 'cinema_critic',
      content: 'A film that stands the test of time. The narrative is compelling, and the message about hope and friendship is powerful. Highly recommended to everyone.',
      rating: 5,
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '3',
      imdbId: 'tt0111161',
      userId: 'user-3',
      username: 'film_enthusiast',
      content: 'The movie is really good, but it felt a bit long for me. Still worth watching though. The prison escape is brilliant.',
      rating: 4,
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ],
  'tt0068646': [ // The Godfather
    {
      id: '4',
      imdbId: 'tt0068646',
      userId: 'user-4',
      username: 'drama_fan',
      content: 'Marlon Brando and Al Pacino are extraordinary. The Godfather saga is a brilliant exploration of power, family, and corruption. A must-watch.',
      rating: 5,
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ],
};

export const getMockReviewsByMovieId = (movieId: string, page: number = 1): { data: Review[]; total: number } => {
  const reviews = mockReviews[movieId] || [];
  const itemsPerPage = 10;
  const start = (page - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  return {
    data: reviews.slice(start, end),
    total: reviews.length,
  };
};

export const addMockReview = (movieId: string, review: Omit<Review, 'id' | 'createdAt' | 'updatedAt'>) => {
  if (!mockReviews[movieId]) {
    mockReviews[movieId] = [];
  }

  const newReview: Review = {
    ...review,
    id: `mock-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  mockReviews[movieId].unshift(newReview);
  return newReview;
};
