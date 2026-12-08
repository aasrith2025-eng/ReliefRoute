import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({
  plugins:[react(), VitePWA({registerType:'autoUpdate', manifest:{name:'ReliefRoute',short_name:'ReliefRoute',description:'Flood and cyclone coordination demo',theme_color:'#143c50',background_color:'#f4f8fa',display:'standalone',icons:[{src:'/icon-192.png',sizes:'192x192',type:'image/png'},{src:'/icon-512.png',sizes:'512x512',type:'image/png'}]},workbox:{navigateFallbackDenylist:[/^\/api\//]}})],
  server:{proxy:{'/api':'http://127.0.0.1:5000'}}
});
