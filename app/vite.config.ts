import{defineConfig}from'vite'
import react from'@vitejs/plugin-react'
import{VitePWA}from'vite-plugin-pwa'
export default defineConfig({plugins:[react(),VitePWA({registerType:'autoUpdate',manifest:{name:'Segundo Cérebro',short_name:'Segundo Cérebro',description:'Biblioteca pessoal de conhecimento',theme_color:'#202a35',background_color:'#f7f5f0',display:'standalone',start_url:'/'},workbox:{navigateFallback:'/index.html'}})]})