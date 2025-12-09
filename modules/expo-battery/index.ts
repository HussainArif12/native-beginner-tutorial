// Reexport the native module. On web, it will be resolved to ExpoBatteryModule.web.ts
// and on native platforms to ExpoBatteryModule.ts
export { default } from './src/ExpoBatteryModule';
export { default as ExpoBatteryView } from './src/ExpoBatteryView';
export * from  './src/ExpoBattery.types';
