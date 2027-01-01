module.exports = ({ config }) => ({
  ...config,
  plugins: ["expo-router"],
  web: { output: "server" },
});
