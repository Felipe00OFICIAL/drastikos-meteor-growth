import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1536px',
				'3xl': '1720px'
			}
		},
		extend: {
			screens: {
				'3xl': '1700px'
			},
			fontFamily: {
				sans: ['Montserrat', 'Inter', 'system-ui', 'sans-serif'],
				display: ['Montserrat', 'Inter', 'sans-serif'],
				serif: ['"Instrument Serif"', 'Georgia', 'serif'],
				body: ['Inter', 'system-ui', 'sans-serif'],
			},
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				// Paleta Conceito "Decolar"
				void: {
					DEFAULT: '#000000',
					950: '#000000',
					900: '#050505',
					800: '#0a0a0a',
					700: '#101010',
				},
				space: {
					DEFAULT: '#000000',
					950: '#000000',
					900: '#050505',
					800: '#0a0a0a',
					700: '#111111',
				},
			teal: {
					DEFAULT: '#1a9988',
					50: '#f0fdf9',
					100: '#ccfbef',
					200: '#99f6e0',
					300: '#5ceac8',
					400: '#2dd4aa',
					500: '#1a9988',
					600: '#12786d',
					700: '#0e5f57',
				},
				purple: {
					DEFAULT: '#7c3aed',
					50: '#f5f3ff',
					100: '#ede9fe',
					200: '#ddd6fe',
					300: '#c4b5fd',
					400: '#a78bfa',
					500: '#7c3aed',
					600: '#6d28d9',
					700: '#5b21b6',
				},
				silver: {
					DEFAULT: '#94a3b8',
					50: '#f8fafc',
					100: '#f1f5f9',
					200: '#e2e8f0',
					300: '#cbd5e1',
					400: '#94a3b8',
					500: '#64748b',
					600: '#475569',
				},
				// Drastikos "Trajetória" — home palette
				ink: {
					DEFAULT: '#111111',
					50: '#f7f7f7',
					100: '#eeeeee',
					200: '#d4d4d4',
					300: '#a3a3a3',
					400: '#666666',
					500: '#3a3a3a',
					900: '#111111',
				},
				paper: {
					DEFAULT: '#FCFCFC',
					50: '#FFFFFF',
					100: '#FCFCFC',
					200: '#F5F5F3',
				},
				petrol: {
					DEFAULT: '#1F3B36',
					50: '#EEF3F1',
					100: '#D6E1DD',
					200: '#A9C0B8',
					300: '#7BA093',
					400: '#4E7F6E',
					500: '#1F3B36',
					600: '#182E2A',
					700: '#11201D',
				},
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				'fade-up': {
					'0%': { opacity: '0', transform: 'translateY(30px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'fade-in': {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' }
				},
				'scale-in': {
					'0%': { opacity: '0', transform: 'scale(0.95)' },
					'100%': { opacity: '1', transform: 'scale(1)' }
				},
				'slide-up': {
					'0%': { opacity: '0', transform: 'translateY(100%)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-15px)' }
				},
		'glow-pulse': {
			'0%, 100%': { boxShadow: '0 0 20px hsl(174 72% 40% / 0.3)' },
			'50%': { boxShadow: '0 0 50px hsl(270 50% 45% / 0.5)' }
		},
		'ignition': {
			'0%, 100%': { 
				boxShadow: '0 0 30px hsl(174 72% 40% / 0.4), 0 0 60px hsl(270 50% 45% / 0.2)',
				transform: 'scale(1)'
			},
			'50%': { 
				boxShadow: '0 0 50px hsl(174 72% 40% / 0.6), 0 0 100px hsl(270 50% 45% / 0.3)',
				transform: 'scale(1.02)'
			}
		},
		'aurora': {
			from: { backgroundPosition: '50% 50%, 50% 50%' },
			to: { backgroundPosition: '350% 50%, 350% 50%' }
		},
		'marquee': {
			'0%': { transform: 'translateX(0)' },
			'100%': { transform: 'translateX(-50%)' }
		}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-up': 'fade-up 0.6s ease-out forwards',
				'fade-in': 'fade-in 0.4s ease-out forwards',
				'scale-in': 'scale-in 0.3s ease-out forwards',
				'slide-up': 'slide-up 0.5s ease-out forwards',
				'float': 'float 6s ease-in-out infinite',
				'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
				'ignition': 'ignition 2s ease-in-out infinite',
				'aurora': 'aurora 60s linear infinite',
				'marquee': 'marquee 120s linear infinite'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;