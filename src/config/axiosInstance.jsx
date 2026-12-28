import axios from 'axios'

export let axiosInstance = axios.create({
    baseURL:'https://api.team-sync.co.in/api',
    withCredentials: true,
});