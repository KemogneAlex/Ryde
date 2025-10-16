const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Configuration pour ignorer les modules natifs seulement sur le web
config.resolver = {
  ...config.resolver,
  resolveRequest: (context, moduleName, platform) => {
    // Ignorer Stripe seulement sur le web, laisser tel quel pour mobile
    if (platform === 'web' && moduleName.includes('@stripe/stripe-react-native')) {
      return {
        type: 'empty',
      };
    }
    // Ignorer react-native-maps seulement sur le web, laisser tel quel pour mobile
    if (platform === 'web' && moduleName.includes('react-native-maps')) {
      return {
        type: 'empty',
      };
    }
    return context.resolveRequest(context, moduleName, platform);
  },
};

module.exports = withNativeWind(config, { input: "./app/global.css" });
