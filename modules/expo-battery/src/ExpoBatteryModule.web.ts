import { registerWebModule, NativeModule } from 'expo';

import { ChangeEventPayload } from './ExpoBattery.types';

type ExpoBatteryModuleEvents = {
  onChange: (params: ChangeEventPayload) => void;
}

class ExpoBatteryModule extends NativeModule<ExpoBatteryModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
};

export default registerWebModule(ExpoBatteryModule, 'ExpoBatteryModule');
