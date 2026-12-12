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
			padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2.5rem', xl: '3rem' },
			screens: {
				sm: '640px', md: '768px', lg: '1024px', xl: '1280px',
				'2xl': '1440px'
			}
		},
		extend: {
			screens: {
				'3xl': '1700px'
			},
			fontFamily: {
				sans: ['Figtree', 'system-ui', 'sans-serif'],
				display: ['Figtree', 'system-ui', 'sans-serif'],
				heading: ['Figtree', 'system-ui', 'sans-serif'],
				mono: ['Geist Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
				editorial: ['Instrument Serif', 'Georgia', 'serif'],
				condensed: ['Anton', 'Impact', 'sans-serif'],
			},
			fontSize: {
				xs: ['clamp(0.8125rem, 0.78rem + 0.15vw, 0.875rem)', { lineHeight: '1.5' }],
				sm: ['clamp(0.9375rem, 0.9rem + 0.15vw, 1rem)', { lineHeight: '1.55' }],
				base: ['clamp(1rem, 0.95rem + 0.25vw, 1.125rem)', { lineHeight: '1.6' }],
				lg: ['clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)', { lineHeight: '1.6' }],
				xl: ['clamp(1.1875rem, 1.1rem + 0.4vw, 1.375rem)', { lineHeight: '1.45' }],
				'2xl': ['clamp(1.375rem, 1.2rem + 0.7vw, 1.75rem)', { lineHeight: '1.25' }],
				'3xl': ['clamp(1.5625rem, 1.3rem + 1vw, 2.125rem)', { lineHeight: '1.15' }],
				'4xl': ['clamp(1.875rem, 1.5rem + 1.5vw, 2.625rem)', { lineHeight: '1.1' }],
				'5xl': ['clamp(2.125rem, 1.6rem + 2.2vw, 3.5rem)', { lineHeight: '1.08' }],
				'6xl': ['clamp(2.375rem, 1.7rem + 3vw, 4.25rem)', { lineHeight: '1.06' }],
				'7xl': ['clamp(2.75rem, 1.9rem + 3.6vw, 5rem)', { lineHeight: '1.05' }],
				'8xl': ['clamp(3rem, 2rem + 4.4vw, 5.5rem)', { lineHeight: '1.04' }],
				'9xl': ['clamp(3.5rem, 2.2rem + 5.5vw, 7rem)', { lineHeight: '1' }],
				// Etapa 3 — escala premium (fluida com clamp)
				h1: ['clamp(2.5rem, 1.6rem + 3.8vw, 5.25rem)', { lineHeight: '1.03' }],
				h2: ['clamp(2rem, 1.35rem + 2.6vw, 3.75rem)', { lineHeight: '1.06' }],
				h3: ['clamp(1.5625rem, 1.1rem + 1.5vw, 2.25rem)', { lineHeight: '1.12' }],
				'card-title': ['clamp(1.375rem, 1rem + 1.1vw, 1.875rem)', { lineHeight: '1.18' }],
				lead: ['clamp(1.0625rem, 0.95rem + 0.6vw, 1.375rem)', { lineHeight: '1.55' }],
				body: ['clamp(1rem, 0.9rem + 0.45vw, 1.1875rem)', { lineHeight: '1.65' }],
				stat: ['clamp(2.75rem, 1.7rem + 3.4vw, 5rem)', { lineHeight: '0.95' }],
				btn: ['clamp(1rem, 0.92rem + 0.3vw, 1.125rem)', { lineHeight: '1.2' }],
				aux: ['clamp(0.875rem, 0.82rem + 0.2vw, 1rem)', { lineHeight: '1.5' }],
				eyebrow: ['clamp(0.75rem, 0.7rem + 0.15vw, 0.875rem)', { lineHeight: '1.4' }],
			},
			maxWidth: {
				container: '1440px',
				'container-narrow': '1180px',
				'container-text': '840px',
			},
			colors: {
				ice: 'hsl(var(--ice))',
				charcoal: 'hsl(var(--charcoal))',
				'deep-green': 'hsl(var(--deep-green))',
				gold: 'hsl(var(--gold))',
				manifesto: 'hsl(var(--manifesto))',
				paper: 'hsl(var(--paper))',
				pastel: {
					green: 'var(--pastel-green)',
					lavender: 'var(--pastel-lavender)',
					pink: 'var(--pastel-pink)',
					sky: 'var(--pastel-sky)',
				},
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
					DEFAULT: '#5b7a99',
					50: '#f2f5f8',
					100: '#dde5ee',
					200: '#bcccdc',
					300: '#95afc6',
					400: '#7591b0',
					500: '#5b7a99',
					600: '#48627c',
					700: '#374b60',
				},
				purple: {
					DEFAULT: '#5b7a99',
					50: '#f2f5f8',
					100: '#dde5ee',
					200: '#bcccdc',
					300: '#95afc6',
					400: '#7591b0',
					500: '#5b7a99',
					600: '#48627c',
					700: '#374b60',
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
				}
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