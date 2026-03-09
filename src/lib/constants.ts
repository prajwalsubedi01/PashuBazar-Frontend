// Nepal administrative divisions for location selection
export const nepalDistricts = [
  // Province 1
  { name: 'Bhojpur', province: 1 },
  { name: 'Dhankuta', province: 1 },
  { name: 'Ilam', province: 1 },
  { name: 'Jhapa', province: 1 },
  { name: 'Khotang', province: 1 },
  { name: 'Morang', province: 1 },
  { name: 'Okhaldhunga', province: 1 },
  { name: 'Panchthar', province: 1 },
  { name: 'Sankhuwasabha', province: 1 },
  { name: 'Solukhumbu', province: 1 },
  { name: 'Sunsari', province: 1 },
  { name: 'Taplejung', province: 1 },
  { name: 'Terhathum', province: 1 },
  { name: 'Udayapur', province: 1 },

  // Madhesh Province (Province 2)
  { name: 'Bara', province: 2 },
  { name: 'Dhanusha', province: 2 },
  { name: 'Mahottari', province: 2 },
  { name: 'Parsa', province: 2 },
  { name: 'Rautahat', province: 2 },
  { name: 'Saptari', province: 2 },
  { name: 'Sarlahi', province: 2 },
  { name: 'Siraha', province: 2 },

  // Bagmati Province (Province 3)
  { name: 'Bhaktapur', province: 3 },
  { name: 'Chitwan', province: 3 },
  { name: 'Dhading', province: 3 },
  { name: 'Dolakha', province: 3 },
  { name: 'Kathmandu', province: 3 },
  { name: 'Kavrepalanchok', province: 3 },
  { name: 'Lalitpur', province: 3 },
  { name: 'Makwanpur', province: 3 },
  { name: 'Nuwakot', province: 3 },
  { name: 'Ramechhap', province: 3 },
  { name: 'Rasuwa', province: 3 },
  { name: 'Sindhuli', province: 3 },
  { name: 'Sindhupalchok', province: 3 },

  // Gandaki Province (Province 4)
  { name: 'Baglung', province: 4 },
  { name: 'Gorkha', province: 4 },
  { name: 'Kaski', province: 4 },
  { name: 'Lamjung', province: 4 },
  { name: 'Manang', province: 4 },
  { name: 'Mustang', province: 4 },
  { name: 'Myagdi', province: 4 },
  { name: 'Nawalpur', province: 4 },
  { name: 'Parbat', province: 4 },
  { name: 'Syangja', province: 4 },
  { name: 'Tanahun', province: 4 },

  // Lumbini Province (Province 5)
  { name: 'Arghakhanchi', province: 5 },
  { name: 'Banke', province: 5 },
  { name: 'Bardiya', province: 5 },
  { name: 'Dang', province: 5 },
  { name: 'Gulmi', province: 5 },
  { name: 'Kapilvastu', province: 5 },
  { name: 'Nawalparasi East', province: 5 },
  { name: 'Nawalparasi West', province: 5 },
  { name: 'Palpa', province: 5 },
  { name: 'Pyuthan', province: 5 },
  { name: 'Rolpa', province: 5 },
  { name: 'Rukum East', province: 5 },
  { name: 'Rupandehi', province: 5 },

  // Karnali Province (Province 6)
  { name: 'Dailekh', province: 6 },
  { name: 'Dolpa', province: 6 },
  { name: 'Humla', province: 6 },
  { name: 'Jajarkot', province: 6 },
  { name: 'Jumla', province: 6 },
  { name: 'Kalikot', province: 6 },
  { name: 'Mugu', province: 6 },
  { name: 'Rukum West', province: 6 },
  { name: 'Salyan', province: 6 },
  { name: 'Surkhet', province: 6 },

  // Sudurpashchim Province (Province 7)
  { name: 'Achham', province: 7 },
  { name: 'Baitadi', province: 7 },
  { name: 'Bajhang', province: 7 },
  { name: 'Bajura', province: 7 },
  { name: 'Dadeldhura', province: 7 },
  { name: 'Darchula', province: 7 },
  { name: 'Doti', province: 7 },
  { name: 'Kailali', province: 7 },
  { name: 'Kanchanpur', province: 7 },
];

export const animalTypes = [
  { value: 'cow', label: 'Cow', labelNepali: 'गाई' },
  { value: 'buffalo', label: 'Buffalo', labelNepali: 'भैंसी' },
  { value: 'goat', label: 'Goat', labelNepali: 'बाख्रा' },
  { value: 'sheep', label: 'Sheep', labelNepali: 'भेडा' },
  { value: 'pig', label: 'Pig', labelNepali: 'सुंगुर' },
  { value: 'chicken', label: 'Chicken', labelNepali: 'कुखुरा' },
  { value: 'other', label: 'Other', labelNepali: 'अन्य' },
];

export const commonBreeds = {
  cow: ['Jersey', 'Holstein Friesian', 'Local Breed', 'Crossbreed', 'Brown Swiss'],
  buffalo: ['Murrah', 'Nili-Ravi', 'Local Breed', 'Crossbreed'],
  goat: ['Boer', 'Khari', 'Chyangra', 'Local Breed', 'Crossbreed'],
  sheep: ['Local Breed', 'Crossbreed', 'Bheda', 'Baruwal'],
  pig: ['Large White', 'Duroc', 'Local Breed', 'Crossbreed'],
  chicken: ['Broiler', 'Layer', 'Giriraj', 'Local Breed'],
  other: ['Mixed', 'Specify in description'],
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-NP', {
    style: 'currency',
    currency: 'NPR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

export const getAgeString = (years: number, months: number): string => {
  if (years === 0) return `${months} ${months === 1 ? 'month' : 'months'}`;
  if (months === 0) return `${years} ${years === 1 ? 'year' : 'years'}`;
  return `${years}y ${months}m`;
};
