// homebridge-lib ships no type declarations, so these describe the part the
// template uses. The names are the ones homebridge-lib 9 provides.
declare module 'homebridge-lib/EveHomeKitTypes' {
  import type { API, Characteristic, Service, WithUUID } from 'homebridge';

  export type EveServiceName =
    | 'AirPressureSensor'
    | 'Consumption'
    | 'ContactSensor'
    | 'History'
    | 'MotionSensor'
    | 'Outlet'
    | 'TemperatureSensor'
    | 'Thermostat'
    | 'Weather';

  export type EveCharacteristicName =
    | 'AirParticulateDensity'
    | 'AirPressure'
    | 'Char11E'
    | 'Char158'
    | 'ClosedDuration'
    | 'Clouds'
    | 'ColorTemperature'
    | 'ColorTemperatureKelvin'
    | 'Condition'
    | 'ConditionCategory'
    | 'ConfigCommand'
    | 'ConfigData'
    | 'Consumption'
    | 'CurrentConsumption'
    | 'CurrentTemperature'
    | 'Day'
    | 'DewPoint'
    | 'Duration'
    | 'ElectricCurrent'
    | 'Elevation'
    | 'ElgatoDeviceStatus'
    | 'HistoryEntries'
    | 'HistoryRequest'
    | 'HistoryStatus'
    | 'LastActivation'
    | 'MaximumWindSpeed'
    | 'MinimumTemperature'
    | 'ObservationTime'
    | 'OpenDuration'
    | 'Ozone'
    | 'ProgramCommand'
    | 'ProgramData'
    | 'Rain'
    | 'Rain1h'
    | 'Rain24h'
    | 'RainProbability'
    | 'ResetTotal'
    | 'Sensitivity'
    | 'SetTime'
    | 'Snow'
    | 'TimesOpened'
    | 'TotalConsumption'
    | 'UvIndex'
    | 'VOCLevel'
    | 'ValvePosition'
    | 'Visibility'
    | 'Voltage'
    | 'WeatherTrend'
    | 'WindDirection'
    | 'WindSpeed';

  export class EveHomeKitTypes {
    constructor(api: API);

    // Like the services homebridge provides: each knows its own UUID, so it is
    // created with just an optional name and subtype
    Services: Record<EveServiceName, typeof Service & WithUUID<new (displayName?: string, subtype?: string) => Service>>;
    Characteristics: Record<EveCharacteristicName, WithUUID<new () => Characteristic>>;
  }
}
