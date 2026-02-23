import axios from 'axios';

const baseUrl = 'https://newsapi.org/v2';
const apiKey = '9527c549353e43ddbd0f8f0581c68958';
export function getData(url: string) {
  const myUrl = `${baseUrl}${url}&apiKey=${apiKey}`;
  return axios.get(myUrl);
}
