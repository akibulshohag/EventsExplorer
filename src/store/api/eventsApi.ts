import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL, API_KEY } from '../../constants';

export interface Event {
  id: string;
  name: string;
  dates: { start: { localDate: string; localTime?: string } };
  images: { url: string }[];
  _embedded?: {
    venues: { name: string; location?: { longitude: string; latitude: string } }[];
  };
  classifications: { segment: { name: string } }[];
  info?: string;
  url: string;
}

interface EventsResponse {
  _embedded?: { events: Event[] };
  page: { totalPages: number; number: number };
}

export const eventsApi = createApi({
  reducerPath: 'eventsApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  endpoints: (builder) => ({
    searchEvents: builder.query<EventsResponse, { keyword?: string; city?: string; page?: number }>({
      query: ({ keyword, city, page = 0 }) => {
        const params = new URLSearchParams({
          apikey: API_KEY,
          size: '20',
          page: page.toString(),
        });
        if (keyword) params.append('keyword', keyword);
        if (city) params.append('city', city);
        return `events.json?${params.toString()}`;
      },
    }),
  }),
});

export const { useSearchEventsQuery } = eventsApi;