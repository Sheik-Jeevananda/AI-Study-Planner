import axios from 'axios';


const api = axios.create({ baseURL: 'https://ai-study-planner-server.onrender.com/api' });


api.interceptors.request.use((config : any) :any=>{
    const token = localStorage.getItem('token');
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
});

export default api;