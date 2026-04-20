// src/reducer/AppReducer.js

export const initialState = {
  movies: [],        // All movies fetched from API or added
  favorites: [],     // Array of movie IDs that are favorited
  loading: false,
  error: null,
};

// All state updates happen here (mandatory for CA2)
export const appReducer = (state, action) => {
  switch (action.type) {

    case "SET_MOVIES":
      return {
        ...state,
        movies: action.payload,
        loading: false,
      };

    case "ADD_MOVIE":
      return {
        ...state,
        movies: [...state.movies, action.payload],
      };

    case "DELETE_MOVIE":
      return {
        ...state,
        movies: state.movies.filter(movie => movie.id !== action.payload),
        favorites: state.favorites.filter(id => id !== action.payload),
      };

    case "TOGGLE_WATCHED":
      return {
        ...state,
        movies: state.movies.map(movie =>
          movie.id === action.payload
            ? { ...movie, watched: !movie.watched }
            : movie
        ),
      };

    case "ADD_TO_FAVORITES":
      if (state.favorites.includes(action.payload)) return state; // avoid duplicates
      return {
        ...state,
        favorites: [...state.favorites, action.payload],
      };

    case "REMOVE_FROM_FAVORITES":
      return {
        ...state,
        favorites: state.favorites.filter(id => id !== action.payload),
      };

    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };

    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
};