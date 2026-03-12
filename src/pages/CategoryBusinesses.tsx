import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, MapPin, Phone, ExternalLink, BadgeCheck, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

// Mock business data for each category
const getBusinessesByCategory = (category: string) => {
  const allBusinesses = {
    "Restaurants": [
      {
        name: "Royal Indian Kitchen",
        category: "Restaurants",
        location: "Connaught Place, Delhi",
        rating: 4.8,
        reviews: 342,
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Fine Dining", "North Indian"],
        phone: "+91-9876543210",
        address: "123 Connaught Place, New Delhi - 110001",
        description: "Authentic Indian cuisine with modern twist. Serving traditional dishes with contemporary presentation."
      },
      {
        name: "Bella Italia",
        category: "Restaurants",
        location: "MG Road, Bangalore",
        rating: 4.6,
        reviews: 289,
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Italian", "Fine Dining"],
        phone: "+91-9876543211",
        address: "456 MG Road, Bangalore - 560001",
        description: "Authentic Italian cuisine with imported ingredients. Wood-fired pizzas and fresh pastas."
      },
      {
        name: "Dragon Palace",
        category: "Restaurants",
        location: "Chinatown, Mumbai",
        rating: 4.7,
        reviews: 456,
        image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Chinese", "Asian"],
        phone: "+91-9876543212",
        address: "789 Chinatown, Mumbai - 400001",
        description: "Traditional Chinese cuisine with authentic flavors. Specializing in Cantonese and Sichuan dishes."
      }
    ],
    "Home Services": [
      {
        name: "QuickFix Plumbing",
        category: "Home Services",
        location: "Andheri, Mumbai",
        rating: 4.5,
        reviews: 198,
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Plumbing", "Emergency"],
        phone: "+91-9876543213",
        address: "321 Andheri West, Mumbai - 400058",
        description: "24/7 plumbing services for residential and commercial properties. Emergency repairs available."
      },
      {
        name: "CleanHome Services",
        category: "Home Services",
        location: "Whitefield, Bangalore",
        rating: 4.8,
        reviews: 312,
        image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Cleaning", "Housekeeping"],
        phone: "+91-9876543214",
        address: "654 Whitefield, Bangalore - 560066",
        description: "Professional cleaning services for homes and offices. Eco-friendly products used."
      }
    ],
    "Business Services": [
      {
        name: "TechSphere Solutions",
        category: "Business Services",
        location: "Koramangala, Bangalore",
        rating: 4.9,
        reviews: 189,
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Web Dev", "Mobile Apps"],
        phone: "+91-9876543215",
        address: "987 Koramangala, Bangalore - 560034",
        description: "Full-stack development services. Custom web and mobile applications."
      },
      {
        name: "BizConsult Advisors",
        category: "Business Services",
        location: "Bandra, Mumbai",
        rating: 4.7,
        reviews: 267,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Consulting", "Strategy"],
        phone: "+91-9876543216",
        address: "147 Bandra East, Mumbai - 400051",
        description: "Business consulting and strategic planning services for startups and enterprises."
      }
    ],
    "Healthcare": [
      {
        name: "City Hospital",
        category: "Healthcare",
        location: "Anna Nagar, Chennai",
        rating: 4.6,
        reviews: 523,
        image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Hospital", "Emergency"],
        phone: "+91-9876543217",
        address: "258 Anna Nagar, Chennai - 600040",
        description: "Multi-specialty hospital with 24/7 emergency services and advanced medical facilities."
      },
      {
        name: "DentalCare Clinic",
        category: "Healthcare",
        location: "Connaught Place, Delhi",
        rating: 4.8,
        reviews: 189,
        image: "https://images.unsplash.com/photo-1606811951340-0116dd42e238?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Dental", "Cosmetic"],
        phone: "+91-9876543218",
        address: "369 Connaught Place, New Delhi - 110001",
        description: "Complete dental care services including cosmetic dentistry and orthodontics."
      }
    ],
    "Education": [
      {
        name: "Global Learning Institute",
        category: "Education",
        location: "South Extension, Delhi",
        rating: 4.7,
        reviews: 298,
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Training", "Certification"],
        phone: "+91-9876543219",
        address: "741 South Extension, New Delhi - 110049",
        description: "Professional training and certification courses in technology and business skills."
      }
    ],
    "Real Estate": [
      {
        name: "Prime Properties",
        category: "Real Estate",
        location: "Gurgaon, Haryana",
        rating: 4.5,
        reviews: 345,
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Residential", "Commercial"],
        phone: "+91-9876543220",
        address: "852 Golf Course Road, Gurgaon - 122009",
        description: "Real estate services for buying, selling, and renting properties in Delhi NCR."
      }
    ],
    "Automotive": [
      {
        name: "AutoCare Workshop",
        category: "Automotive",
        location: "Lajpat Nagar, Delhi",
        rating: 4.6,
        reviews: 412,
        image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Repairs", "Service"],
        phone: "+91-9876543221",
        address: "963 Lajpat Nagar, New Delhi - 110024",
        description: "Complete automotive repair and maintenance services for all car brands."
      }
    ],
    "Shopping": [
      {
        name: "FashionHub Mall",
        category: "Shopping",
        location: "Phoenix Mall, Mumbai",
        rating: 4.4,
        reviews: 678,
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Fashion", "Lifestyle"],
        phone: "+91-9876543222",
        address: "159 Phoenix Mall, Mumbai - 400069",
        description: "Premium shopping destination with international and local fashion brands."
      }
    ],
    "IT & Software": [
      {
        name: "CodeMasters",
        category: "IT & Software",
        location: "Electronic City, Bangalore",
        rating: 4.9,
        reviews: 234,
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Development", "Consulting"],
        phone: "+91-9876543223",
        address: "357 Electronic City, Bangalore - 560100",
        description: "Software development and IT consulting services. Specializing in cloud solutions."
      }
    ],
    "Creative Arts": [
      {
        name: "ArtStudio Pro",
        category: "Creative Arts",
        location: "Colaba, Mumbai",
        rating: 4.7,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Design", "Photography"],
        phone: "+91-9876543224",
        address: "468 Colaba, Mumbai - 400005",
        description: "Creative design and photography services for businesses and individuals."
      }
    ],
    "Legal": [
      {
        name: "LegalEase Associates",
        category: "Legal Services",
        location: "Anna Nagar, Chennai",
        rating: 4.6,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=250&fit=crop",
        verified: false,
        tags: ["Corporate Law", "IP Rights"],
        phone: "+91-9876543225",
        address: "579 Anna Nagar, Chennai - 600040",
        description: "Legal services for corporate law, intellectual property, and business contracts."
      }
    ],
    "Travel": [
      {
        name: "Wanderlust Tours",
        category: "Travel",
        location: "Pune, Maharashtra",
        rating: 4.5,
        reviews: 387,
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Tours", "Packages"],
        phone: "+91-9876543226",
        address: "680 FC Road, Pune - 411004",
        description: "Travel planning and tour packages for domestic and international destinations."
      }
    ],
    "Beauty & Spa": [
      {
        name: "Glow Beauty Salon",
        category: "Beauty & Spa",
        location: "Juhu, Mumbai",
        rating: 4.7,
        reviews: 298,
        image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Hair Care", "Facial"],
        phone: "+91-9876543227",
        address: "123 Juhu Beach, Mumbai - 400049",
        description: "Complete beauty and wellness services including hair styling, facials, and spa treatments."
      },
      {
        name: "Tranquil Spa Retreat",
        category: "Beauty & Spa",
        location: "Koramangala, Bangalore",
        rating: 4.8,
        reviews: 412,
        image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Massage", "Wellness"],
        phone: "+91-9876543228",
        address: "456 Koramangala, Bangalore - 560034",
        description: "Luxury spa experience with traditional and modern massage therapies."
      }
    ],
    "Photography": [
      {
        name: "LensCraft Studios",
        category: "Photography",
        location: "Andheri, Mumbai",
        rating: 4.6,
        reviews: 234,
        image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Portrait", "Events"],
        phone: "+91-9876543229",
        address: "789 Andheri West, Mumbai - 400058",
        description: "Professional photography services for weddings, portraits, and corporate events."
      }
    ],
    "Fitness & Gym": [
      {
        name: "FitZone Gym",
        category: "Fitness & Gym",
        location: "Bandra, Mumbai",
        rating: 4.5,
        reviews: 567,
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Gym", "Personal Training"],
        phone: "+91-9876543230",
        address: "321 Bandra East, Mumbai - 400051",
        description: "Modern fitness center with state-of-the-art equipment and certified trainers."
      },
      {
        name: "Yoga Bliss Studio",
        category: "Fitness & Gym",
        location: "Whitefield, Bangalore",
        rating: 4.7,
        reviews: 389,
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Yoga", "Meditation"],
        phone: "+91-9876543231",
        address: "654 Whitefield, Bangalore - 560066",
        description: "Peaceful yoga studio offering various classes for all levels."
      }
    ],
    "Hotels & Lodging": [
      {
        name: "Grand Palace Hotel",
        category: "Hotels & Lodging",
        location: "Connaught Place, Delhi",
        rating: 4.4,
        reviews: 892,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Luxury", "Business"],
        phone: "+91-9876543232",
        address: "987 Connaught Place, New Delhi - 110001",
        description: "Five-star hotel with modern amenities and excellent service."
      }
    ],
    "Transportation": [
      {
        name: "City Cabs",
        category: "Transportation",
        location: "Multiple Locations",
        rating: 4.3,
        reviews: 1245,
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Taxi", "Airport Transfer"],
        phone: "+91-9876543233",
        address: "Service available citywide",
        description: "Reliable taxi and transportation services with 24/7 availability."
      }
    ],
    "Electronics": [
      {
        name: "TechHub Electronics",
        category: "Electronics",
        location: "Electronic City, Bangalore",
        rating: 4.5,
        reviews: 678,
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Gadgets", "Repairs"],
        phone: "+91-9876543234",
        address: "147 Electronic City, Bangalore - 560100",
        description: "Latest electronics and gadgets with expert repair services."
      }
    ],
    "Food Delivery": [
      {
        name: "QuickBite Delivery",
        category: "Food Delivery",
        location: "Citywide Service",
        rating: 4.6,
        reviews: 2156,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Fast Delivery", "All Cuisine"],
        phone: "+91-9876543235",
        address: "Online ordering platform",
        description: "Fast and reliable food delivery from your favorite restaurants."
      }
    ],
    "Books & Stationery": [
      {
        name: "Knowledge Hub",
        category: "Books & Stationery",
        location: "MG Road, Bangalore",
        rating: 4.4,
        reviews: 345,
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Books", "Stationery"],
        phone: "+91-9876543236",
        address: "258 MG Road, Bangalore - 560001",
        description: "Wide collection of books, stationery, and educational materials."
      }
    ],
    "Entertainment": [
      {
        name: "FunZone Cinema",
        category: "Entertainment",
        location: "Forum Mall, Bangalore",
        rating: 4.5,
        reviews: 1234,
        image: "https://images.unsplash.com/photo-1489599735734-79b4dfe3b7a9?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Movies", "Events"],
        phone: "+91-9876543237",
        address: "369 Forum Mall, Bangalore - 560001",
        description: "Modern multiplex with latest movies and entertainment options."
      }
    ],
    "Security Services": [
      {
        name: "SafeGuard Security",
        category: "Security Services",
        location: "Gurgaon, Haryana",
        rating: 4.6,
        reviews: 456,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Security", "Surveillance"],
        phone: "+91-9876543238",
        address: "741 Golf Course Road, Gurgaon - 122009",
        description: "Professional security services for homes and businesses."
      }
    ],
    "Construction": [
      {
        name: "BuildRight Contractors",
        category: "Construction",
        location: "Noida, UP",
        rating: 4.5,
        reviews: 567,
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Construction", "Renovation"],
        phone: "+91-9876543239",
        address: "852 Sector 62, Noida - 201301",
        description: "Reliable construction and renovation services with quality workmanship."
      }
    ],
    "Event Planning": [
      {
        name: "Celebration Planners",
        category: "Event Planning",
        location: "Powai, Mumbai",
        rating: 4.7,
        reviews: 389,
        image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400&h=250&fit=crop",
        verified: true,
        tags: ["Weddings", "Corporate Events"],
        phone: "+91-9876543240",
        address: "963 Powai, Mumbai - 400076",
        description: "Complete event planning services for weddings, corporate events, and celebrations."
      }
    ]
  };

  return allBusinesses[category as keyof typeof allBusinesses] || [];
};

const CategoryBusinesses = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const decodedCategoryName = decodeURIComponent(categoryName || "");
  const businesses = getBusinessesByCategory(decodedCategoryName);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-3xl font-bold text-foreground md:text-4xl">
              {decodedCategoryName} Businesses
            </h1>
            <p className="mt-2 text-muted-foreground">
              Discover verified businesses in {decodedCategoryName.toLowerCase()}
            </p>
          </motion.div>
        </div>

        {/* Business List */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {businesses.map((biz, i) => (
            <motion.div
              key={biz.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group overflow-hidden rounded-2xl border border-border/50 bg-card shadow-card transition-all duration-300 hover:shadow-card-hover"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={biz.image}
                  alt={biz.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 flex gap-1.5">
                  {biz.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-card/90 px-2.5 py-1 text-[10px] font-medium text-foreground backdrop-blur-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                {biz.verified && (
                  <div className="absolute top-3 right-3">
                    <BadgeCheck className="h-5 w-5 text-primary bg-card/90 rounded-full p-1 backdrop-blur-sm" />
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {biz.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{biz.category}</p>
                  </div>
                  <div className="flex items-center gap-1 rounded-lg bg-accent/10 px-2 py-1">
                    <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                    <span className="text-sm font-bold text-accent">{biz.rating}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {biz.location}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {biz.reviews} reviews
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    {biz.phone}
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {biz.description}
                </p>

                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 text-sm">
                    Get Quote
                  </Button>
                  <Button size="sm" variant="outline" className="px-3">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="px-3">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {businesses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No businesses found in this category.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CategoryBusinesses;