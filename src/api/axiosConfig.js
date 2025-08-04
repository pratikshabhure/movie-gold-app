import axios from 'axios';

export default axios.create({
  baseURL: 'https://6e253b55c814.ngrok-free.app',
  headers: { "ngrok-skip-browser-warning": "true" }
});

