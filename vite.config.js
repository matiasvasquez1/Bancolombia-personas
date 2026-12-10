// Ajustes para que el proyecto funcione y se pueda abrir en el navegador.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
