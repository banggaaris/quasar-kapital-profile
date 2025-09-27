import { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent } from '../components/ui/dialog';
import { 
  Building2, Users, Award, Calendar, MapPin, Eye, 
  X, ChevronLeft, ChevronRight, Camera 
} from 'lucide-react';

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Photos', count: 24 },
    { id: 'office', name: 'Office & Facilities', count: 8 },
    { id: 'team', name: 'Team & Culture', count: 6 },
    { id: 'events', name: 'Events & Awards', count: 5 },
    { id: 'meetings', name: 'Client Meetings', count: 3 },
    { id: 'achievements', name: 'Achievements', count: 2 }
  ];

  const galleryItems = [
    // Office & Facilities
    {
      id: 1,
      category: 'office',
      title: 'Jakarta Headquarters',
      description: 'Our modern headquarters in the heart of Jakarta\'s business district',
      location: 'Jakarta, Indonesia',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 2,
      category: 'office',
      title: 'Executive Conference Room',
      description: 'State-of-the-art conference facilities for client meetings and strategic planning',
      location: 'Jakarta Office',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 3,
      category: 'office',
      title: 'Trading Floor',
      description: 'Advanced trading and analytics floor equipped with real-time market data systems',
      location: 'Jakarta Office',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 4,
      category: 'office',
      title: 'Client Lounge Area',
      description: 'Comfortable and professional client reception and waiting area',
      location: 'Jakarta Office',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 5,
      category: 'office',
      title: 'Innovation Lab',
      description: 'Dedicated space for fintech innovation and digital transformation initiatives',
      location: 'Jakarta Office',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 6,
      category: 'office',
      title: 'Library & Research Center',
      description: 'Comprehensive financial research library and quiet study areas',
      location: 'Jakarta Office',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 7,
      category: 'office',
      title: 'Rooftop Garden',
      description: 'Sustainable rooftop garden providing a peaceful environment for employees',
      location: 'Jakarta Office',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 8,
      category: 'office',
      title: 'Surabaya Branch Office',
      description: 'Our expanding presence in East Java\'s commercial hub',
      location: 'Surabaya, Indonesia',
      date: '2022',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },

    // Team & Culture
    {
      id: 9,
      category: 'team',
      title: 'Annual Team Building',
      description: 'Team building activities strengthening collaboration and company culture',
      location: 'Bogor, Indonesia',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 10,
      category: 'team',
      title: 'New Employee Orientation',
      description: 'Welcoming new team members to the PT Quasar Kapital family',
      location: 'Jakarta Office',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 11,
      category: 'team',
      title: 'Company Retreat',
      description: 'Strategic planning retreat with senior leadership team',
      location: 'Bandung, Indonesia',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 12,
      category: 'team',
      title: 'Training Workshop',
      description: 'Professional development workshop on advanced financial modeling',
      location: 'Jakarta Office',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 13,
      category: 'team',
      title: 'Cultural Celebration',
      description: 'Celebrating Indonesian Independence Day with traditional activities',
      location: 'Jakarta Office',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 14,
      category: 'team',
      title: 'Innovation Day',
      description: 'Employees presenting innovative ideas for business improvement',
      location: 'Jakarta Office',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },

    // Events & Awards
    {
      id: 15,
      category: 'events',
      title: 'Best Advisory Firm Award',
      description: 'Receiving the Best Investment Advisory Firm award from Indonesian Financial Services Authority',
      location: 'Jakarta Convention Center',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 16,
      category: 'events',
      title: 'Finance Industry Summit',
      description: 'Dr. Bambang Wijaya keynoting at the Annual Finance Industry Summit',
      location: 'Bali International Convention Centre',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 17,
      category: 'events',
      title: 'Client Appreciation Gala',
      description: 'Annual gala dinner celebrating partnerships with our valued clients',
      location: 'Jakarta, Indonesia',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 18,
      category: 'events',
      title: 'Sustainability Awards',
      description: 'Recognition for leadership in sustainable finance and ESG investing',
      location: 'Jakarta, Indonesia',
      date: '2022',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 19,
      category: 'events',
      title: '15th Anniversary Celebration',
      description: 'Celebrating 15 years of excellence in financial advisory services',
      location: 'Jakarta, Indonesia',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },

    // Client Meetings
    {
      id: 20,
      category: 'meetings',
      title: 'Strategic Planning Session',
      description: 'Working session with multinational corporation on restructuring strategy',
      location: 'Jakarta Office',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 21,
      category: 'meetings',
      title: 'IPO Preparation Meeting',
      description: 'Preparing a technology company for initial public offering',
      location: 'Jakarta Office',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 22,
      category: 'meetings',
      title: 'Investment Committee',
      description: 'Quarterly investment committee meeting reviewing portfolio performance',
      location: 'Jakarta Office',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },

    // Achievements
    {
      id: 23,
      category: 'achievements',
      title: 'ISO Certification',
      description: 'Receiving ISO 9001:2015 Quality Management System certification',
      location: 'Jakarta Office',
      date: '2022',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 24,
      category: 'achievements',
      title: 'CFA Institute Partnership',
      description: 'Signing partnership agreement with CFA Institute for professional development',
      location: 'Jakarta, Indonesia',
      date: '2023',
      image: '/api/placeholder/600/400',
      thumbnail: '/api/placeholder/300/200'
    }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (selectedImage !== null) {
      switch (e.key) {
        case 'Escape':
          closeLightbox();
          break;
        case 'ArrowRight':
          nextImage();
          break;
        case 'ArrowLeft':
          prevImage();
          break;
      }
    }
  };

  // Add event listener for keyboard navigation
  useState(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-quasar-blue/10 text-quasar-blue border-quasar-blue/20 hover:bg-quasar-blue/20 mb-6">
              Company Gallery
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Behind the Scenes at
              <span className="block text-quasar-blue">PT Quasar Kapital</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Take a visual journey through our offices, team culture, achievements, and memorable moments 
              that define our commitment to excellence in financial advisory services.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Stats */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="w-16 h-16 rounded-full bg-quasar-blue/10 flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-quasar-blue" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">3</div>
              <div className="text-gray-600">Office Locations</div>
            </div>
            <div>
              <div className="w-16 h-16 rounded-full bg-quasar-blue/10 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-quasar-blue" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">50+</div>
              <div className="text-gray-600">Team Members</div>
            </div>
            <div>
              <div className="w-16 h-16 rounded-full bg-quasar-blue/10 flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-quasar-blue" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">15+</div>
              <div className="text-gray-600">Industry Awards</div>
            </div>
            <div>
              <div className="w-16 h-16 rounded-full bg-quasar-blue/10 flex items-center justify-center mx-auto mb-4">
                <Camera className="w-8 h-8 text-quasar-blue" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">500+</div>
              <div className="text-gray-600">Memorable Moments</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Photo Gallery</h2>
            <p className="text-lg text-gray-600">
              Explore our visual story through different categories of our corporate journey.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={selectedCategory === category.id ? "bg-quasar-blue hover:bg-quasar-blue/90" : ""}
              >
                {category.name} ({category.count})
              </Button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((item, index) => (
              <Card 
                key={item.id} 
                className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer overflow-hidden group"
                onClick={() => openLightbox(index)}
              >
                <div className="relative">
                  <div className="aspect-[4/3] bg-gray-200 relative overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                      <Camera className="w-8 h-8 text-gray-500" />
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                          <Eye className="w-6 h-6 text-gray-700" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate">{item.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{item.date}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Dialog open={selectedImage !== null} onOpenChange={closeLightbox}>
        <DialogContent className="max-w-5xl w-full h-[90vh] p-0 bg-black/95 border-0">
          {selectedImage !== null && (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Close Button */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-10 text-white hover:bg-white/20"
                onClick={closeLightbox}
              >
                <X className="w-6 h-6" />
              </Button>

              {/* Navigation Buttons */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20"
                onClick={prevImage}
              >
                <ChevronLeft className="w-8 h-8" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20"
                onClick={nextImage}
              >
                <ChevronRight className="w-8 h-8" />
              </Button>

              {/* Image */}
              <div className="w-full h-full flex items-center justify-center p-16">
                <div className="relative max-w-full max-h-full">
                  <div className="aspect-[4/3] max-w-4xl max-h-[70vh] bg-gray-700 rounded-lg flex items-center justify-center">
                    <Camera className="w-16 h-16 text-gray-400" />
                  </div>
                </div>
              </div>

              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-2">{filteredImages[selectedImage].title}</h3>
                  <p className="text-gray-300 mb-4">{filteredImages[selectedImage].description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{filteredImages[selectedImage].location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{filteredImages[selectedImage].date}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Image Counter */}
              <div className="absolute top-4 left-4 bg-black/50 rounded-full px-3 py-1 text-white text-sm">
                {selectedImage + 1} / {filteredImages.length}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default GalleryPage;