export default interface SsidUpdateRequest {
  providerId: string;
  locationName: string;
  state: "Active" | "Inactive";
  type: string;
  cpUrl: string;
  latitude: string;
  langitude: string;
  address: string;
  deviceId: string;
  status: string;
  ssid: string;
  openBetween: string;
  avgSpeed: number;
  freeBand: number;
  paymentModes: string;
  description: string;
  loginScheme: string;
}
