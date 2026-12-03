import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: [
      'dist/**/*',
      'dev-dist/**/*',
      'android/**/*',
      'ios/**/*',
      'scripts/**/*',
      'node_modules/**/*',
      'src/**/*',
      'server.ts',
      'capacitor.config.ts',
    ],
  },
  firebaseRulesPlugin.configs['flat/recommended'],
];
