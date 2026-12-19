import { defineConfig } from 'vite'

// Bundle only the photos the portfolio uses, leaving source assets out of dist.
export default defineConfig({ publicDir: false, base: './' })
