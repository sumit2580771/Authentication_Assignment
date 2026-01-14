/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0d9488',
                    light: '#2dd4bf',
                    dark: '#0f766e'
                }
            }
        },
    },
    plugins: [],
}
