import { TrimSpecifications } from '../types/vehicle';

export const trimSpecifications: TrimSpecifications[] = [
  {
    name: 's-4x2',
    displayName: 'S 4x2',
    price: 33550,
    drivetrain: 'RWD',
    imageUrl: 'https://www.nissanusa.com/content/dam/Nissan/us/vehicles/frontier/vehicle-profile-assets/2026/version-2026-frontier-crew-cab-s-4x2-glacier-white.png',
    tires: 'P265/70SR16 all-season',
    wheels: '16" silver aluminum-alloy',
    towingCapacity: 'Up to 7,040 lbs',
    fuelEconomy: {
      city: 19,
      highway: 24,
      combined: 21
    },
    dimensions: {
      length: '210.2"',
      width: '73.0"',
      height: '71.8"',
      groundClearance: '7.8"',
      bedLength: '59.5"',
      bedVolume: '40.1 cu.ft.'
    },
    infotainment: {
      screen: '8" touch',
      carplay: 'Wired',
      speakers: 4,
      siriusXM: false,
      usb: 2,
      wirelessCharging: false
    },
    interior: {
      seats: 'Cloth',
      driverSeat: '6-way manual',
      lumbarSupport: false,
      heatedSeats: false,
      heatedSteeringWheel: false,
      steeringMaterial: 'Urethane',
      moonroof: false
    },
    exterior: {
      headlights: 'LED low/high',
      fogLights: false,
      grille: 'Black'
    },
    keyFeatures: [
      '3.8L V6 310 HP',
      '9-speed automatic',
      '7,040 lbs towing',
      'Safety Shield 360',
      '8" touchscreen',
      'LED headlights'
    ]
  },
  {
    name: 'sv-4x2',
    displayName: 'SV 4x2',
    price: 36190,
    drivetrain: 'RWD',
    imageUrl: 'https://www.nissanusa.com/content/dam/Nissan/us/vehicles/frontier/vehicle-profile-assets/2026/version-2026-frontier-crew-cab-sv-4x2-red-alert.png',
    tires: 'P265/65SR17 all-season',
    wheels: '17" grey aluminum-alloy',
    towingCapacity: 'Up to 7,000 lbs',
    fuelEconomy: {
      city: 19,
      highway: 24,
      combined: 21
    },
    dimensions: {
      length: '210.2"',
      width: '73.0"',
      height: '71.4"',
      groundClearance: '7.5"',
      bedLength: '59.5"',
      bedVolume: '40.1 cu.ft.'
    },
    infotainment: {
      screen: '12.3" touch',
      carplay: 'Wireless',
      speakers: 6,
      siriusXM: true,
      usb: 4,
      wirelessCharging: false
    },
    interior: {
      seats: 'Premium cloth',
      driverSeat: '8-way power',
      lumbarSupport: true,
      heatedSeats: false,
      heatedSteeringWheel: false,
      steeringMaterial: 'Urethane',
      moonroof: false
    },
    exterior: {
      headlights: 'LED low/high',
      fogLights: false,
      grille: 'Body-color'
    },
    keyFeatures: [
      '12.3" touchscreen',
      'Wireless CarPlay/Android Auto',
      '8-way power driver seat',
      'SiriusXM Radio',
      '6 speakers',
      'Premium cloth seats'
    ]
  },
  {
    name: 'pro-x-4x2',
    displayName: 'PRO-X 4x2',
    price: 38570,
    drivetrain: 'RWD',
    imageUrl: 'https://www.nissanusa.com/content/dam/Nissan/us/vehicles/frontier/vehicle-profile-assets/2026/version-2026-frontier-crew-cab-pro-x-4x2-super-black.png',
    tires: 'P265/65SR17 all-terrain',
    wheels: '17" machined w/ painted accents',
    towingCapacity: 'Up to 6,910 lbs',
    fuelEconomy: {
      city: 19,
      highway: 24,
      combined: 21
    },
    dimensions: {
      length: '210.2"',
      width: '73.0"',
      height: '72.3"',
      groundClearance: '8.4"',
      bedLength: '59.5"',
      bedVolume: '40.1 cu.ft.'
    },
    infotainment: {
      screen: '12.3" touch',
      carplay: 'Wireless',
      speakers: 6,
      siriusXM: true,
      usb: 4,
      wirelessCharging: false
    },
    interior: {
      seats: 'PRO-X embroidered cloth',
      driverSeat: '8-way power',
      lumbarSupport: true,
      heatedSeats: true,
      heatedSteeringWheel: true,
      steeringMaterial: 'Leather',
      moonroof: false
    },
    exterior: {
      headlights: 'LED low/high',
      fogLights: true,
      grille: 'Black'
    },
    keyFeatures: [
      'All-terrain tires',
      'LED fog lights',
      'Heated seats & steering',
      'Leather steering wheel',
      'PRO-X embroidered seats',
      'Remote start'
    ]
  },
  {
    name: 'pro-4x',
    displayName: 'PRO-4X 4x4 Long Bed',
    price: 42370,
    drivetrain: '4WD (2-speed transfer case)',
    imageUrl: 'https://www.nissanusa.com/content/dam/Nissan/us/vehicles/frontier/vehicle-profile-assets/2026/version-2026-frontier-crew-cab-pro-4x-long-bed-4x4-gun-metallic.png',
    tires: 'P265/70SR17 all-terrain',
    wheels: '17" machined w/ painted accents',
    towingCapacity: 'Up to 6,310 lbs',
    fuelEconomy: {
      city: 16,
      highway: 20,
      combined: 18
    },
    dimensions: {
      length: '224.1"',
      width: '74.7"',
      height: '72.9"',
      groundClearance: '8.6"',
      bedLength: '73.3"',
      bedVolume: '49.2 cu.ft.'
    },
    infotainment: {
      screen: '12.3" touch',
      carplay: 'Wireless',
      speakers: 6,
      siriusXM: true,
      usb: 4,
      wirelessCharging: false
    },
    interior: {
      seats: 'PRO-4X embroidered cloth',
      driverSeat: '8-way power',
      lumbarSupport: true,
      heatedSeats: true,
      heatedSteeringWheel: true,
      steeringMaterial: 'Leather',
      moonroof: false
    },
    exterior: {
      headlights: 'LED low/high',
      fogLights: true,
      grille: 'Black'
    },
    keyFeatures: [
      '4WD with terrain modes',
      'Long bed (73.3")',
      'Hill descent control',
      '8.6" ground clearance',
      'Off-road tuned suspension',
      'Bilstein shocks'
    ]
  }
];

export const engineSpecs = {
  engine: '3.8-liter VQ DOHC 24-valve V6',
  horsepower: '310 hp @ 6,400 rpm',
  torque: '281 lb-ft @ 4,400 rpm',
  transmission: '9-speed automatic',
  fuelType: 'Regular unleaded'
};

export const safetyFeatures = [
  { name: 'Automatic Emergency Braking', icon: 'shield-alert' },
  { name: 'Pedestrian Detection', icon: 'user-check' },
  { name: 'Blind Spot Warning', icon: 'eye' },
  { name: 'Lane Departure Warning', icon: 'route' },
  { name: 'Intelligent Cruise Control', icon: 'gauge' },
  { name: 'Rear Automatic Braking', icon: 'car' },
  { name: 'High Beam Assist', icon: 'lightbulb' },
  { name: 'Driver Alertness Monitor', icon: 'coffee' },
  { name: '360° Camera (available)', icon: 'camera' },
  { name: 'Emergency SOS', icon: 'phone' }
];

export const warrantyInfo = {
  basic: '3 years / 36,000 miles',
  powertrain: '5 years / 60,000 miles',
  corrosion: '5 years / Unlimited miles',
  roadside: '3 years / 36,000 miles'
};
