import axios from 'axios';

const produtosAPI = axios.create({
  baseURL: 'http://localhost:3030',
});

export default produtosAPI;
