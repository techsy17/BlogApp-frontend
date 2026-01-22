import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
})

// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// export default defineConfig({
//   plugins: [
//     react({
//       babel: {
//         plugins: [['babel-plugin-react-compiler']],
//       },
//     }),
//   ],

//   server: {
//     host: true,
//     allowedHosts: [
//       'unsacrificed-kimberlie-basipetal.ngrok-free.dev',
//     ],
//     proxy: {
//       '/api': 'http://localhost:8000',
//     },
//   },
// })
