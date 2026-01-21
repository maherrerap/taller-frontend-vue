import api from "./api";

const authService = {
    async register(userData: any){
        try{
            const response = await api.post('/auth/register', userData)
            return response.data
        }catch (error: any){
            throw error.response?.data || {message: 'Error de Conexión'}
        }
    },

    async login(credentials: any){
        try{
            const response = await api.post('/auth/login', credentials)

            if(response.data.accessToken){
                localStorage.setItem('access_token', response.data.accessToken)
            }

            return response.data
        }catch (error: any){
            throw error.response?.data || {message: 'Error de Conexión'}
        }
    },

    async getProfile(){
        try{
            const response = await api.get('/auth/profile')
            return response.data.user || response.data
        }catch (error: any){
            throw error.response?.data || {message: 'Error al obtener el perfil '}
        }
    },

    logout(){
        localStorage.removeItem('access_token')
    },

    isAuthenticated(): boolean{
        return !!localStorage.getItem('access_token')
    },   

    getToken(): string | null{
        return localStorage.getItem('access_token')
    }
}

export default authService