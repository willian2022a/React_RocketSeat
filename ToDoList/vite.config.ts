import { defineConfig, type PluginOption } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import svgr from "vite-plugin-svgr" //esse um plugin que pega o conteudo de um svg e coloca no retorno de um componente react

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), svgr() as PluginOption],
})
