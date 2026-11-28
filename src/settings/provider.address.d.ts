export interface SettingsProviderAddressCity {
    name: string;
}
export interface SettingsProviderAddressState {
    code: string;
    name: string;
    cities: SettingsProviderAddressCity[];
}
export interface SettingsProviderAddressStatesResponse {
    country: string;
    states: Omit<SettingsProviderAddressState, 'cities'>[];
}
export interface SettingsProviderAddressCitiesResponse {
    country: string;
    state: string;
    cities: SettingsProviderAddressCity[];
}
