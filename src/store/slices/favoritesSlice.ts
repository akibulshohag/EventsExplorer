import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { storage } from '../../../App';

interface FavoritesState {
  favorites: Event[];
}

const FAVORITES_KEY = 'favorites';

const loadFavorites = (): Event[] => {
  const saved = storage.getString(FAVORITES_KEY);
  return saved ? JSON.parse(saved) : [];
};

const initialState: FavoritesState = {
  favorites: loadFavorites(),
};

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<Event>) => {
      state.favorites.push(action.payload);
      storage.set(FAVORITES_KEY, JSON.stringify(state.favorites));
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.favorites = state.favorites.filter((event) => event.id !== action.payload);
      storage.set(FAVORITES_KEY, JSON.stringify(state.favorites));
    },
  },
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;

export default favoritesSlice.reducer;