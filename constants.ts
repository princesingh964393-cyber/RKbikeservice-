import { VehicleData, CategoryType } from './types';

export const EMAIL_RECIPIENT = "princesingh964393@gmail.com";

export const CATEGORIES: { id: CategoryType; label: string }[] = [
  { id: 'honda', label: 'Honda Vehicles' },
  { id: 'engine', label: 'Engine Bikes' },
  { id: 'electric', label: 'Electric Scooters' },
  { id: 'scooty', label: 'Scooties' },
];

export const CATEGORY_IMAGES: { [key in CategoryType]: { url: string; alt: string }[] } = {
  honda: [
    { url: 'https://images.unsplash.com/photo-1625043484555-47841a752840?auto=format&fit=crop&w=800&q=80', alt: 'Popular Honda Scooters' },
    { url: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80', alt: 'Reliable Performance' },
    { url: 'https://images.unsplash.com/photo-1487800940032-1cf21118ccde?auto=format&fit=crop&w=800&q=80', alt: 'City Commuting' }
  ],
  engine: [
    { url: 'https://images.unsplash.com/photo-1558981806-ec527fa84f3d?auto=format&fit=crop&w=800&q=80', alt: 'Classic Cruisers' },
    { url: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80', alt: 'Engine Specialists' },
    { url: 'https://images.unsplash.com/photo-1502744688676-96c204dc8f3e?auto=format&fit=crop&w=800&q=80', alt: 'Heavy Bikes' }
  ],
  electric: [
    { url: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80', alt: 'Smart Electric Tech' },
    { url: 'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=800&q=80', alt: 'Charging Solutions' },
    { url: 'https://images.unsplash.com/photo-1664366620952-475c879d6756?auto=format&fit=crop&w=800&q=80', alt: 'Eco Friendly Rides' }
  ],
  scooty: [
    { url: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=800&q=80', alt: 'Urban Zip' },
    { url: 'https://images.unsplash.com/photo-1626847037657-fd3622613ce3?auto=format&fit=crop&w=800&q=80', alt: 'Stylish Scooters' },
    { url: 'https://images.unsplash.com/photo-1485965120184-e224f7a11db9?auto=format&fit=crop&w=800&q=80', alt: 'Comfort & Style' }
  ],
};

export const VEHICLE_LISTS: { [key in CategoryType]: { id: string; icon: string; name: string; desc: string }[] } = {
  honda: [
    { id: 'honda-activa', icon: '🛵', name: 'Honda Activa', desc: 'Most popular scooter with reliable performance' },
    { id: 'honda-dio', icon: '🛵', name: 'Honda Dio', desc: 'Sporty design with excellent fuel efficiency' },
    { id: 'honda-shine', icon: '🏍️', name: 'Honda Shine', desc: 'Comfortable bike with smooth riding experience' },
    { id: 'honda-unicorn', icon: '🏍️', name: 'Honda Unicorn', desc: 'Powerful engine with premium features' },
    { id: 'honda-cb', icon: '🏍️', name: 'Honda CB Hornet', desc: 'Streetfighter with aggressive styling' },
    { id: 'honda-aviator', icon: '🛵', name: 'Honda Aviator', desc: 'Premium scooter with advanced features' },
  ],
  engine: [
    { id: 'royal-enfield', icon: '🏍️', name: 'Royal Enfield', desc: 'Classic cruiser with powerful engine' },
    { id: 'bajaj-pulsar', icon: '🏍️', name: 'Bajaj Pulsar', desc: 'Sporty bike with great performance' },
    { id: 'yamaha', icon: '🏍️', name: 'Yamaha Bikes', desc: 'High-performance bikes with advanced technology' },
    { id: 'suzuki', icon: '🏍️', name: 'Suzuki Bikes', desc: 'Reliable bikes with smooth engines' },
    { id: 'hero', icon: '🏍️', name: 'Hero Bikes', desc: 'Fuel-efficient bikes with low maintenance' },
    { id: 'tvs', icon: '🏍️', name: 'TVS Bikes', desc: 'Stylish bikes with great features' },
  ],
  electric: [
    { id: 'ola-electric', icon: '🔋', name: 'Ola Electric', desc: 'Smart electric scooter with advanced features' },
    { id: 'ather', icon: '🔋', name: 'Ather Energy', desc: 'Premium electric scooter with great performance' },
    { id: 'hero-electric', icon: '🔋', name: 'Hero Electric', desc: 'Reliable electric scooter with good range' },
    { id: 'revolt', icon: '🔋', name: 'Revolt Bikes', desc: 'AI-enabled electric motorcycle' },
    { id: 'bajaj-chetak', icon: '🔋', name: 'Bajaj Chetak', desc: 'Classic design with modern electric technology' },
    { id: 'tvs-iqube', icon: '🔋', name: 'TVS iQube', desc: 'Smart electric scooter from TVS' },
  ],
  scooty: [
    { id: 'suzuki-access', icon: '🛵', name: 'Suzuki Access', desc: 'Powerful scooter with great pickup' },
    { id: 'tvs-jupiter', icon: '🛵', name: 'TVS Jupiter', desc: 'Family scooter with comfortable ride' },
    { id: 'yamaha-fascino', icon: '🛵', name: 'Yamaha Fascino', desc: 'Stylish scooter with retro design' },
    { id: 'hero-pleasure', icon: '🛵', name: 'Hero Pleasure', desc: 'Women-friendly scooter with easy handling' },
    { id: 'vespa', icon: '🛵', name: 'Vespa Scooters', desc: 'Premium Italian scooters with classic style' },
    { id: 'aprilla', icon: '🛵', name: 'Aprilia Scooters', desc: 'Sporty scooters with great performance' },
  ],
};

export const VEHICLE_DETAILS: VehicleData = {
  // Honda
  'honda-activa': {
    icon: '🛵',
    name: 'Honda Activa',
    description: 'Most popular scooter with reliable performance',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tubeless tire puncture fixing with high-quality patches', price: '₹80-150' },
        { title: 'Brake Service', description: 'Brake pad replacement and brake fluid change', price: '₹200-350' },
        { title: 'Electrical System', description: 'Battery check, wiring repair, and lighting system service', price: '₹150-300' },
        { title: 'Oil Change', description: 'Engine oil and gear oil replacement', price: '₹180-250' },
        { title: 'Full Service', description: 'Complete bike servicing including all above services', price: '₹600-900' }
    ]
  },
  'honda-dio': {
      icon: '🛵',
      name: 'Honda Dio',
      description: 'Sporty design with excellent fuel efficiency',
      services: [
          { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
          { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
          { title: 'Puncture Repair', description: 'Professional tire repair for tubeless tires', price: '₹80-150' },
          { title: 'Suspension Service', description: 'Front fork oil change and rear shock repair', price: '₹250-400' },
          { title: 'Electrical System', description: 'Complete electrical diagnostics and repair', price: '₹150-350' },
          { title: 'Chain Service', description: 'Chain cleaning, lubrication and adjustment', price: '₹100-200' },
          { title: 'Full Service', description: 'Complete scooter servicing with all components', price: '₹600-900' }
      ]
  },
  'honda-shine': {
    icon: '🏍️',
    name: 'Honda Shine',
    description: 'Comfortable bike with smooth riding experience',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tube and tubeless tire puncture fixing', price: '₹80-150' },
        { title: 'Brake System', description: 'Disc brake servicing and drum brake adjustment', price: '₹200-400' },
        { title: 'Electrical Work', description: 'Battery, alternator and lighting system repair', price: '₹180-350' },
        { title: 'Chain & Sprocket', description: 'Chain tightening and sprocket replacement', price: '₹300-500' },
        { title: 'Full Service', description: 'Complete bike servicing with all components', price: '₹700-1000' }
    ]
  },
  'honda-unicorn': {
    icon: '🏍️',
    name: 'Honda Unicorn',
    description: 'Powerful engine with premium features',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tube and tubeless tire puncture fixing', price: '₹80-150' },
        { title: 'Brake System', description: 'Disc brake servicing and drum brake adjustment', price: '₹200-400' },
        { title: 'Electrical Work', description: 'Battery, alternator and lighting system repair', price: '₹180-350' },
        { title: 'Chain & Sprocket', description: 'Chain tightening and sprocket replacement', price: '₹300-500' },
        { title: 'Full Service', description: 'Complete bike servicing with all components', price: '₹700-1000' }
    ]
  },
  'honda-cb': {
    icon: '🏍️',
    name: 'Honda CB Hornet',
    description: 'Streetfighter with aggressive styling',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tubeless tire puncture fixing', price: '₹80-150' },
        { title: 'Brake System', description: 'Disc brake overhaul and fluid change', price: '₹300-500' },
        { title: 'Electrical System', description: 'Complete wiring harness and electrical repair', price: '₹250-450' },
        { title: 'Chain Service', description: 'Chain adjustment and sprocket replacement', price: '₹400-600' },
        { title: 'Full Service', description: 'Complete bike overhaul and servicing', price: '₹800-1200' }
    ]
  },
  'honda-aviator': {
    icon: '🛵',
    name: 'Honda Aviator',
    description: 'Premium scooter with advanced features',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tubeless tire puncture fixing', price: '₹80-150' },
        { title: 'Brake Service', description: 'Disc brake servicing and pad replacement', price: '₹250-400' },
        { title: 'Electrical System', description: 'Battery, wiring, and lighting system service', price: '₹200-350' },
        { title: 'Suspension Service', description: 'Front fork oil change and rear shock repair', price: '₹300-500' },
        { title: 'Full Service', description: 'Complete scooter servicing with all components', price: '₹700-1100' }
    ]
  },

  // Engine
  'royal-enfield': {
    icon: '🏍️',
    name: 'Royal Enfield',
    description: 'Classic cruiser with powerful engine',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tubeless tire puncture fixing', price: '₹100-180' },
        { title: 'Electrical System', description: 'Complete wiring harness and electrical repair', price: '₹400-700' },
        { title: 'Brake Service', description: 'Disc brake overhaul and fluid change', price: '₹400-600' },
        { title: 'Chain Service', description: 'Chain adjustment and sprocket replacement', price: '₹500-800' },
        { title: 'Full Service', description: 'Complete bike overhaul and servicing', price: '₹1000-1800' }
    ]
  },
  'bajaj-pulsar': {
    icon: '🏍️',
    name: 'Bajaj Pulsar',
    description: 'Sporty bike with great performance',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tubeless tire puncture fixing', price: '₹80-150' },
        { title: 'Electrical System', description: 'Complete electrical diagnostics and repair', price: '₹250-450' },
        { title: 'Brake Service', description: 'Disc brake servicing and fluid change', price: '₹300-500' },
        { title: 'Chain & Sprocket', description: 'Chain tightening and sprocket replacement', price: '₹400-600' },
        { title: 'Full Service', description: 'Complete bike servicing with all components', price: '₹800-1200' }
    ]
  },
  'yamaha': {
    icon: '🏍️',
    name: 'Yamaha Bikes',
    description: 'High-performance bikes with advanced technology',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tubeless tire puncture fixing', price: '₹80-150' },
        { title: 'Electrical System', description: 'Complete wiring and electrical component repair', price: '₹300-500' },
        { title: 'Brake Service', description: 'Disc brake overhaul and pad replacement', price: '₹350-550' },
        { title: 'Chain Service', description: 'Chain adjustment and sprocket replacement', price: '₹400-650' },
        { title: 'Full Service', description: 'Complete bike overhaul and servicing', price: '₹900-1400' }
    ]
  },
  'suzuki': {
    icon: '🏍️',
    name: 'Suzuki Bikes',
    description: 'Reliable bikes with smooth engines',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tubeless tire puncture fixing', price: '₹80-150' },
        { title: 'Electrical System', description: 'Complete electrical diagnostics and repair', price: '₹250-450' },
        { title: 'Brake Service', description: 'Disc and drum brake servicing', price: '₹300-500' },
        { title: 'Chain Service', description: 'Chain adjustment and lubrication', price: '₹200-400' },
        { title: 'Full Service', description: 'Complete bike servicing with all components', price: '₹700-1100' }
    ]
  },
  'hero': {
    icon: '🏍️',
    name: 'Hero Bikes',
    description: 'Fuel-efficient bikes with low maintenance',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tube and tubeless tire puncture fixing', price: '₹80-150' },
        { title: 'Electrical System', description: 'Battery, wiring, and lighting system service', price: '₹200-400' },
        { title: 'Brake Service', description: 'Drum brake adjustment and servicing', price: '₹200-350' },
        { title: 'Chain Service', description: 'Chain tightening and lubrication', price: '₹150-300' },
        { title: 'Full Service', description: 'Complete bike servicing with all components', price: '₹600-900' }
    ]
  },
  'tvs': {
    icon: '🏍️',
    name: 'TVS Bikes',
    description: 'Stylish bikes with great features',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tubeless tire puncture fixing', price: '₹80-150' },
        { title: 'Electrical System', description: 'Complete electrical diagnostics and repair', price: '₹250-450' },
        { title: 'Brake Service', description: 'Disc brake servicing and fluid change', price: '₹300-500' },
        { title: 'Chain Service', description: 'Chain adjustment and sprocket replacement', price: '₹350-550' },
        { title: 'Full Service', description: 'Complete bike servicing with all components', price: '₹700-1100' }
    ]
  },

  // Electric
  'ola-electric': {
    icon: '🔋',
    name: 'Ola Electric',
    description: 'Smart electric scooter with advanced features',
    services: [
        { title: 'Battery Replacement', description: 'Complete battery replacement with warranty', price: '₹3000-5000', isElectric: true },
        { title: 'Motor Service', description: 'Electric motor inspection and repair', price: '₹800-1200', isElectric: true },
        { title: 'Controller Repair', description: 'Electronic controller diagnostics and repair', price: '₹500-800', isElectric: true },
        { title: 'Brake Service', description: 'Disc brake servicing and pad replacement', price: '₹200-350' },
        { title: 'Charging System', description: 'Charging port and cable repair', price: '₹300-500', isElectric: true },
        { title: 'Software Update', description: 'Latest firmware and performance updates', price: '₹200-300', isElectric: true },
        { title: 'Full Service', description: 'Complete electric scooter servicing', price: '₹1200-1800' }
    ]
  },
  'ather': {
    icon: '🔋',
    name: 'Ather Energy',
    description: 'Premium electric scooter with great performance',
    services: [
        { title: 'Battery Service', description: 'Lithium-ion battery health check and maintenance', price: '₹400-600', isElectric: true },
        { title: 'Motor Repair', description: 'BLDC motor inspection and servicing', price: '₹1000-1500', isElectric: true },
        { title: 'Controller Service', description: 'Electronic controller diagnostics and firmware update', price: '₹600-900', isElectric: true },
        { title: 'Brake System', description: 'Regenerative braking system service', price: '₹350-550' },
        { title: 'Software Update', description: 'Latest firmware and performance updates', price: '₹250-400', isElectric: true },
        { title: 'Charging Port', description: 'Charging port repair and replacement', price: '₹400-600', isElectric: true },
        { title: 'Full Service', description: 'Complete electric scooter overhaul', price: '₹1500-2200' }
    ]
  },
  'hero-electric': {
    icon: '🔋',
    name: 'Hero Electric',
    description: 'Reliable electric scooter with good range',
    services: [
        { title: 'Battery Check', description: 'Complete battery health diagnosis and maintenance', price: '₹300-500', isElectric: true },
        { title: 'Motor Service', description: 'Electric motor inspection and repair', price: '₹700-1100', isElectric: true },
        { title: 'Controller Repair', description: 'Electronic controller diagnostics and repair', price: '₹400-700', isElectric: true },
        { title: 'Brake Service', description: 'Disc brake servicing and pad replacement', price: '₹200-350' },
        { title: 'Charging System', description: 'Charging port and cable repair', price: '₹250-450', isElectric: true },
        { title: 'Wiring Check', description: 'Complete wiring harness inspection', price: '₹200-400', isElectric: true },
        { title: 'Full Service', description: 'Complete electric scooter servicing', price: '₹1000-1600' }
    ]
  },
  'revolt': {
    icon: '🔋',
    name: 'Revolt Bikes',
    description: 'AI-enabled electric motorcycle',
    services: [
        { title: 'Battery Service', description: 'Lithium-ion battery health check', price: '₹500-800', isElectric: true },
        { title: 'Motor Service', description: 'Electric motor inspection and repair', price: '₹1200-1800', isElectric: true },
        { title: 'Controller Service', description: 'AI controller diagnostics and update', price: '₹700-1100', isElectric: true },
        { title: 'Brake System', description: 'Disc brake servicing and fluid change', price: '₹400-600' },
        { title: 'Software Update', description: 'Latest AI and performance updates', price: '₹300-500', isElectric: true },
        { title: 'Charging System', description: 'Fast charging system repair', price: '₹400-700', isElectric: true },
        { title: 'Full Service', description: 'Complete electric motorcycle servicing', price: '₹1800-2500' }
    ]
  },
  'bajaj-chetak': {
    icon: '🔋',
    name: 'Bajaj Chetak',
    description: 'Classic design with modern electric technology',
    services: [
        { title: 'Battery Check', description: 'Battery health diagnosis and maintenance', price: '₹400-600', isElectric: true },
        { title: 'Motor Repair', description: 'Electric motor inspection and servicing', price: '₹900-1400', isElectric: true },
        { title: 'Controller Repair', description: 'Electronic controller diagnostics', price: '₹500-800', isElectric: true },
        { title: 'Brake Service', description: 'Disc brake servicing and pad replacement', price: '₹300-500' },
        { title: 'Charging System', description: 'Charging port and cable repair', price: '₹350-600', isElectric: true },
        { title: 'Wiring Check', description: 'Complete wiring harness inspection', price: '₹250-450', isElectric: true },
        { title: 'Full Service', description: 'Complete electric scooter servicing', price: '₹1300-2000' }
    ]
  },
  'tvs-iqube': {
    icon: '🔋',
    name: 'TVS iQube',
    description: 'Smart electric scooter from TVS',
    services: [
        { title: 'Battery Service', description: 'Battery health check and maintenance', price: '₹350-550', isElectric: true },
        { title: 'Motor Service', description: 'Electric motor inspection and repair', price: '₹800-1300', isElectric: true },
        { title: 'Controller Service', description: 'Electronic controller diagnostics', price: '₹450-750', isElectric: true },
        { title: 'Brake System', description: 'Disc brake servicing and fluid change', price: '₹300-500' },
        { title: 'Software Update', description: 'Latest firmware updates', price: '₹200-350', isElectric: true },
        { title: 'Charging System', description: 'Charging port and cable repair', price: '₹300-550', isElectric: true },
        { title: 'Full Service', description: 'Complete electric scooter servicing', price: '₹1200-1900' }
    ]
  },

  // Scooty
  'suzuki-access': {
    icon: '🛵',
    name: 'Suzuki Access',
    description: 'Powerful scooter with great pickup',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tubeless tire puncture fixing', price: '₹80-150' },
        { title: 'Brake Service', description: 'Drum brake adjustment and servicing', price: '₹200-350' },
        { title: 'Electrical System', description: 'Battery, wiring, and lighting system service', price: '₹200-400' },
        { title: 'Oil Change', description: 'Engine oil and gear oil replacement', price: '₹180-250' },
        { title: 'Full Service', description: 'Complete scooter servicing with all components', price: '₹600-900' }
    ]
  },
  'tvs-jupiter': {
    icon: '🛵',
    name: 'TVS Jupiter',
    description: 'Family scooter with comfortable ride',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tubeless tire puncture fixing', price: '₹80-150' },
        { title: 'Brake Service', description: 'Drum brake adjustment and servicing', price: '₹200-350' },
        { title: 'Electrical System', description: 'Battery, wiring, and lighting system service', price: '₹200-400' },
        { title: 'Oil Change', description: 'Engine oil and gear oil replacement', price: '₹180-250' },
        { title: 'Full Service', description: 'Complete scooter servicing with all components', price: '₹600-900' }
    ]
  },
  'yamaha-fascino': {
    icon: '🛵',
    name: 'Yamaha Fascino',
    description: 'Stylish scooter with retro design',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tubeless tire puncture fixing', price: '₹80-150' },
        { title: 'Brake Service', description: 'Drum brake adjustment and servicing', price: '₹200-350' },
        { title: 'Electrical System', description: 'Battery, wiring, and lighting system service', price: '₹200-400' },
        { title: 'Oil Change', description: 'Engine oil and gear oil replacement', price: '₹180-250' },
        { title: 'Full Service', description: 'Complete scooter servicing with all components', price: '₹600-900' }
    ]
  },
  'hero-pleasure': {
    icon: '🛵',
    name: 'Hero Pleasure',
    description: 'Women-friendly scooter with easy handling',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tubeless tire puncture fixing', price: '₹80-150' },
        { title: 'Brake Service', description: 'Drum brake adjustment and servicing', price: '₹200-350' },
        { title: 'Electrical System', description: 'Battery, wiring, and lighting system service', price: '₹200-400' },
        { title: 'Oil Change', description: 'Engine oil and gear oil replacement', price: '₹180-250' },
        { title: 'Full Service', description: 'Complete scooter servicing with all components', price: '₹600-900' }
    ]
  },
  'vespa': {
    icon: '🛵',
    name: 'Vespa Scooters',
    description: 'Premium Italian scooters with classic style',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tubeless tire puncture fixing', price: '₹100-200' },
        { title: 'Brake Service', description: 'Disc brake servicing and fluid change', price: '₹300-500' },
        { title: 'Electrical System', description: 'Complete electrical diagnostics and repair', price: '₹300-550' },
        { title: 'Oil Change', description: 'Engine oil and gear oil replacement', price: '₹250-400' },
        { title: 'Full Service', description: 'Complete premium scooter servicing', price: '₹800-1300' }
    ]
  },
  'aprilla': {
    icon: '🛵',
    name: 'Aprilia Scooters',
    description: 'Sporty scooters with great performance',
    services: [
        { title: 'Hap Engine', description: 'Complete engine servicing and repair', price: '₹5000', isEngine: true },
        { title: 'Full Engine', description: 'Complete engine replacement with new parts', price: '₹7000', isEngine: true },
        { title: 'Puncture Repair', description: 'Tubeless tire puncture fixing', price: '₹100-200' },
        { title: 'Brake Service', description: 'Disc brake servicing and fluid change', price: '₹350-550' },
        { title: 'Electrical System', description: 'Complete electrical diagnostics and repair', price: '₹350-600' },
        { title: 'Oil Change', description: 'Engine oil and gear oil replacement', price: '₹300-450' },
        { title: 'Full Service', description: 'Complete sport scooter servicing', price: '₹900-1400' }
    ]
  }
};