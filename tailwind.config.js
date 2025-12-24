/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			animation: {
				"snow-fall": "snowfall 10s linear infinite",
			},
			keyframes: {
				snowfall: {
					"0%": { transform: "translateY(-10px) rotate(0deg)" },
					"100%": { transform: "translateY(100vh) rotate(360deg)" },
				},
			},
		},
	},
	plugins: [],
};
