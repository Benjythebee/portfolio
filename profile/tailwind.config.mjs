import tailwindBase from '../tailwind.config.mjs'

/** @type {import('tailwindcss').Config} */
export default {
  ...tailwindBase,
  content: ['./index.html', './*.tsx', './components/**/*.tsx'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Inter',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif'
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Cascadia Code',
          'Menlo',
          'Consolas',
          'monospace'
        ]
      },
      colors: {
        accent: {
          DEFAULT: '#a78bfa',
          strong: '#8b5cf6',
          soft: 'rgb(167 139 250 / 0.14)'
        }
      },
      transitionTimingFunction: {
        // Fast start, long soft landing: reads as "snappy but smooth".
        out: 'cubic-bezier(0.22, 1, 0.36, 1)'
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'none' }
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' }
        },
        'slide-in-right': {
          from: { opacity: '0', transform: 'translateX(24px)' },
          to: { opacity: '1', transform: 'none' }
        },
        'fill-x': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' }
        },
        'grow-y': {
          from: { transform: 'scaleY(0)' },
          to: { transform: 'scaleY(1)' }
        }
      },
      animation: {
        'fade-up': 'fade-up 600ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 400ms ease-out both',
        'slide-in-right':
          'slide-in-right 700ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'fill-x': 'fill-x 700ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'grow-y': 'grow-y 900ms cubic-bezier(0.22, 1, 0.36, 1) both'
      },
      boxShadow: {
        panel:
          '0 24px 60px -20px rgb(0 0 0 / 0.65), inset 0 1px 0 0 rgb(255 255 255 / 0.06)'
      }
    }
  }
}
