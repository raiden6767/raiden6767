import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base './' + hash routing = works at raiden6767.github.io/ and raiden6767.github.io/raiden6767/
export default defineConfig({ base: './', plugins: [react()] })
