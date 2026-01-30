/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'rk-brown': '#5D4037',
                'rk-sepia': '#F5F5DC', // Beige/Cream
                'rk-accent': '#A52A2A', // Brown
                'rk-text': '#3E2723',
            },
            fontFamily: {
                'serif': ['"Merriweather"', 'serif'],
                'sans': ['"Open Sans"', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
