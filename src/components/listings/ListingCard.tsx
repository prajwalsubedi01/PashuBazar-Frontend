import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Calendar, TrendingUp } from 'lucide-react';

interface ListingCardProps {
  listing: {
    _id: string;
    title: string;
    animalType: string;
    breed: string;
    price: number;
    images: string[];
    location: {
      district: string;
      municipality: string;
    };
    age: {
      years: number;
      months: number;
    };
    dailyMilkProduction?: number;
    isFeatured?: boolean;
  };
}

export default function ListingCard({ listing }: ListingCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NP', {
      style: 'currency',
      currency: 'NPR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getAgeString = () => {
    const { years, months } = listing.age;
    if (years === 0) return `${months} months`;
    if (months === 0) return `${years} ${years === 1 ? 'year' : 'years'}`;
    return `${years}y ${months}m`;
  };

  return (
    <Link href={`/listings/${listing._id}`}>
      <div className="card group cursor-pointer">
        {/* Image */}
        <div className="relative h-48 w-full overflow-hidden bg-gray-200">
          {listing.isFeatured && (
            <div className="absolute top-2 left-2 z-10 bg-yellow-500 text-white px-2 py-1 rounded text-xs font-bold">
              FEATURED
            </div>
          )}
          {listing.images && listing.images.length > 0 ? (
            <Image
              src={listing.images[0]}
              alt={listing.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No image
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {listing.title}
          </h3>

          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 capitalize">{listing.animalType}</span>
            <span className="text-sm text-gray-600">{listing.breed}</span>
          </div>

          <div className="flex items-center text-sm text-gray-600 mb-2">
            <MapPin className="w-4 h-4 mr-1" />
            {listing.location.municipality}, {listing.location.district}
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              {getAgeString()}
            </div>
            {listing.dailyMilkProduction && (
              <div className="flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                {listing.dailyMilkProduction}L/day
              </div>
            )}
          </div>

          <div className="text-2xl font-bold text-primary-600">
            {formatPrice(listing.price)}
          </div>
        </div>
      </div>
    </Link>
  );
}
