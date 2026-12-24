const variants = {
  production: { applicationId: 'com.example.variants' },
  staging: { applicationId: 'com.example.variants.staging' },
};

module.exports = {
  name: 'Variants',
  slug: 'with-native-variants',
  plugins: [['expo-native-variants', { variants }]],
};
