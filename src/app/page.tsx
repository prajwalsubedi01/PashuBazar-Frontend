import Link from 'next/link'
import { Search, TrendingUp, Shield, Users } from 'lucide-react'
import ListingCard from '@/components/listings/ListingCard'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
        <div className="container-custom py-20 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Nepal's Trusted<br />Livestock Marketplace
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-50">
              Connect directly with farmers. Buy and sell livestock with confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/listings" className="btn-primary text-lg px-8 py-3">
                Browse Livestock
              </Link>
              <Link href="/auth/register" className="btn bg-white text-primary-700 hover:bg-gray-100 text-lg px-8 py-3">
                Start Selling
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Verified Sellers</h3>
              <p className="text-gray-600">
                All sellers go through our verification process to ensure trustworthy transactions
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Direct Connection</h3>
              <p className="text-gray-600">
                No middlemen. Connect directly with farmers and get the best prices
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Smart Filters</h3>
              <p className="text-gray-600">
                Find exactly what you need with our advanced search and filtering options
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Listings</h2>
              <p className="text-gray-600">Handpicked quality livestock from verified sellers</p>
            </div>
            <Link href="/listings" className="btn-outline hidden md:inline-flex">
              View All
            </Link>
          </div>
          
          <div className="text-center py-12 text-gray-500">
            <p>Featured listings will appear here</p>
            <Link href="/listings" className="btn-primary mt-4">
              Browse All Listings
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Livestock Business?
          </h2>
          <p className="text-xl mb-8 text-primary-50">
            Join thousands of farmers and buyers on Nepal's most trusted platform
          </p>
          <Link href="/auth/register" className="btn bg-white text-primary-700 hover:bg-gray-100 text-lg px-8 py-3">
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  )
}
