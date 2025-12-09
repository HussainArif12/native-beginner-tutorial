import * as React from 'react';

import { ExpoBatteryViewProps } from './ExpoBattery.types';

export default function ExpoBatteryView(props: ExpoBatteryViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
