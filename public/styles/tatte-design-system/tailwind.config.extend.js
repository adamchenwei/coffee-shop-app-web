/**
 * Tatte Bakery Design System - Tailwind CSS Configuration Extension
 * 
 * Usage: Merge this into your tailwind.config.js
 * 
 * Example:
 * const tatteConfig = require('./public/styles/tatte-design-system/tailwind.config.extend.js');
 * 
 * module.exports = {
 *   ...tatteConfig,
 *   // your other config
 * }
 * 
 * Or use the spread operator in the theme.extend section
 */

module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1a2e33',
          light: '#edf7f7',
          hover: '#3c6b76',
        },
        secondary: {
          DEFAULT: '#b1ff0a',
          light: '#efffd6',
        },
        neutral: {
          DEFAULT: '#b3b3b3',
          25: '#fbfaf9',
          50: '#f4f3f0',
          100: '#ebebeb',
          200: '#d6d6d6',
          300: '#cccccc',
          400: '#999999',
          500: '#666666',
          600: '#404040',
        },
        black: '#171717',
        white: '#ffffff',
        beige: '#e9e4db',
        error: '#dc362e',
        success: '#22c55e',
        warning: '#f59e0b',
        info: '#3b82f6',
      },
      fontFamily: {
        sans: ['MrEavesXLSanOT', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['AGaramondPro', 'T1Garamond', 'Georgia', 'Times New Roman', 'serif'],
        icons: ['Big Colony Icons'],
      },
      fontSize: {
        xs: ['12px', { lineHeight: '130%' }],
        sm: ['14px', { lineHeight: '130%' }],
        base: ['16px', { lineHeight: '130%' }],
        lg: ['18px', { lineHeight: '130%' }],
        xl: ['20px', { lineHeight: '120%' }],
        '2xl': ['26px', { lineHeight: '120%' }],
        '3xl': ['32px', { lineHeight: '100%' }],
        '4xl': ['48px', { lineHeight: '100%' }],
        '5xl': ['64px', { lineHeight: '100%' }],
        '6xl': ['90px', { lineHeight: '100%' }],
      },
      fontWeight: {
        thin: '100',
        light: '300',
        normal: '400',
        medium: '500',
        bold: '700',
        heavy: '800',
        ultra: '900',
      },
      letterSpacing: {
        tighter: '-1.8px',
        tight: '-0.96px',
        normal: '0',
        wide: '0.4px',
        wider: '0.96px',
        widest: '1.44px',
      },
      spacing: {
        0: '0',
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '20px',
        6: '24px',
        8: '32px',
        10: '40px',
        12: '48px',
        16: '64px',
        20: '80px',
        24: '96px',
        30: '120px',
      },
      borderRadius: {
        none: '0',
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '32px',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
      },
      transitionDuration: {
        fast: '150ms',
        base: '200ms',
        slow: '300ms',
      },
      transitionTimingFunction: {
        base: 'linear',
      },
      screens: {
        sm: '600px',
        md: '900px',
        lg: '1200px',
        xl: '1440px',
      },
      animation: {
        fadeIn: 'fadeIn 0.3s ease-out',
        fadeInUp: 'fadeInUp 0.3s ease-out',
        fadeInDown: 'fadeInDown 0.3s ease-out',
        slideInUp: 'slideInUp 0.3s ease-out',
        slideInDown: 'slideInDown 0.3s ease-out',
        pulse: 'pulse 2s ease-in-out infinite',
        bounce: 'bounce 1s ease infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          from: { opacity: '0', transform: 'translateY(-20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideInUp: {
          from: { opacity: '0', transform: 'translateY(100%)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideInDown: {
          from: { opacity: '0', transform: 'translateY(-100%)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulse: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
        bounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
};
