import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/kakutani-dichotomy-lab/',
  test: {
    environment: 'jsdom',
    globals: true,
  },
})
