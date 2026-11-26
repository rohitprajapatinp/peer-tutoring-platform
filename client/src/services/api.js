import axios from 'axios';

// Pre-configured Axios instance for backend API communication
const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export default API;