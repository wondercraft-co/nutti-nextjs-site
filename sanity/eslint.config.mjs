import studio from '@sanity/eslint-config-studio'
import globals from 'globals'

export default [
  ...studio,
  {
    files: ['importer.js'],
    languageOptions: {globals: globals.node},
  },
  {ignores: ['dist/**', '.sanity/**']},
]
