/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				background: "rgb(8 3 5)",
				panel: "rgb(14 6 9)",
				primary: {
					DEFAULT: "rgb(220 28 60)",
					70: "rgba(220,28,60,0.7)",
				},
				destructive: "rgb(230 60 70)",
			},
			fontFamily: {
				display: ["Hind Siliguri", "system-ui", "sans-serif"],
				sans: ["Hind Siliguri", "system-ui", "sans-serif"],
			},
		},
	},
	plugins: [],
};
