export interface TrimSpecifications {
  name: string;
  displayName: string;
  price: number;
  drivetrain: string;
  imageUrl: string;
  tires: string;
  wheels: string;
  towingCapacity: string;
  fuelEconomy: {
    city: number;
    highway: number;
    combined: number;
  };
  dimensions: {
    length: string;
    width: string;
    height: string;
    groundClearance: string;
    bedLength: string;
    bedVolume: string;
  };
  infotainment: {
    screen: string;
    carplay: string;
    speakers: number;
    siriusXM: boolean;
    usb: number;
    wirelessCharging: boolean;
  };
  interior: {
    seats: string;
    driverSeat: string;
    lumbarSupport: boolean;
    heatedSeats: boolean;
    heatedSteeringWheel: boolean;
    steeringMaterial: string;
    moonroof: boolean;
  };
  exterior: {
    headlights: string;
    fogLights: boolean;
    grille: string;
  };
  keyFeatures: string[];
}

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  interestedTrim?: string;
  requestType: 'test-drive' | 'inventory' | 'contact' | 'newsletter';
}
