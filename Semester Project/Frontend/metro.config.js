const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Windows 'node:sea' error fix
config.resolver.unstable_enablePackageExports = false;

module.exports = config;