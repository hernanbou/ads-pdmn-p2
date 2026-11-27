import axios from 'axios';

const backendClient = axios.create({
  baseURL: 'http://192.168.0.44:3000',
  timeout:10000,
});

export default backendClient;