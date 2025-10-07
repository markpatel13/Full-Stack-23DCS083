import axios from "axios";
const API_KEY = "9fdfed76";
const BASE_URL = "http://www.omdbapi.com/";
export const fetchMovies = (search = "Avengers") =>
  axios.get(`${BASE_URL}?s=${search}&apikey=${API_KEY}`);
export const fetchBanner = (search = "Avengers") =>
  axios.get(`${BASE_URL}?s=${search}&apikey=${API_KEY}`);
export const fetchDetails = (imdbID) =>
  axios.get(`${BASE_URL}?i=${imdbID}&apikey=${API_KEY}`);