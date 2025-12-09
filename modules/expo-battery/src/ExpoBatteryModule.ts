import { NativeModule, requireNativeModule } from "expo";

import { ExpoBatteryModuleEvents } from "./ExpoBattery.types";

declare class ExpoBatteryModule extends NativeModule<ExpoBatteryModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
  getBatteryLevel(): number;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ExpoBatteryModule>("ExpoBattery");
