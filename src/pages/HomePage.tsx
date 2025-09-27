import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { TrendingUp, Shield, Target, Users, ArrowRight, CheckCircle, Star, Building2 } from 'lucide-react';

const HomePage = () => {
  const stats = [
    { number: '500+', label: 'Clients Served', icon: Users },
    { number: '₹50B+', label: 'Assets Managed', icon: TrendingUp },
    { number: '15+', label: 'Years Experience', icon: Building2 },
    { number: '98%', label: 'Success Rate', icon: Star },
  ];

  const services = [
    {
      icon: TrendingUp,
      title: 'Investment Advisory',
      description: 'Strategic investment planning and portfolio management tailored to your business needs.',
      features: ['Portfolio Analysis', 'Risk Assessment', 'Market Research', 'Strategic Planning']
    },
    {
      icon: Shield,
      title: 'Restructuring Services',
      description: 'Comprehensive financial restructuring solutions for business transformation and growth.',
      features: ['Debt Restructuring', 'Corporate Reorganization', 'Turnaround Management', 'Financial Recovery']
    },
    {
      icon: Target,
      title: 'Strategic Consulting',
      description: 'Expert guidance on mergers, acquisitions, and strategic business decisions.',
      features: ['M&A Advisory', 'Due Diligence', 'Valuation Services', 'Strategic Planning']
    },
  ];

  const testimonials = [
    {
      name: 'Ahmad Santoso',
      position: 'CEO, Tech Innovate Indonesia',
      content: 'PT Quasar Kapital transformed our financial strategy. Their expertise in restructuring helped us achieve 300% growth.',
      rating: 5
    },
    {
      name: 'Maria Sari',
      position: 'CFO, Global Manufacturing Ltd',
      content: 'Professional, reliable, and results-driven. The best investment advisory firm we have worked with.',
      rating: 5
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="rgb(59 130 246 / 0.1)" fill-rule="evenodd"%3E%3Ccircle cx="40" cy="40" r="2"/%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        <div className="relative container mx-auto px-4 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-2">
                <Badge className="bg-quasar-blue/20 text-quasar-blue border-quasar-blue/30 hover:bg-quasar-blue/30">
                  Investment & Restructuring Advisory
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Transform Your 
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600">
                    Financial Future
                  </span>
                </h1>
                <p className="text-xl text-gray-300 max-w-lg">
                  Leading Indonesian investment advisory firm providing strategic financial solutions 
                  for sustainable business growth and corporate restructuring.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-quasar-blue hover:bg-quasar-blue/90 text-white" asChild>
                  <Link to="/contact">
                    Get Started Today <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10" asChild>
                  <Link to="/services">
                    Our Services
                  </Link>
                </Button>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-2">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white flex items-center justify-center text-white font-semibold text-sm">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-sm text-gray-300">Trusted by 500+ clients</p>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-sm text-gray-300 ml-1">4.9/5 rating</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative lg:block">
              <div className="relative z-10 bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Portfolio Performance</h3>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">+24.8%</Badge>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Total Assets</span>
                      <span className="font-semibold">₹50.2B</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Annual Growth</span>
                      <span className="font-semibold text-green-400">+18.5%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Success Rate</span>
                      <span className="font-semibold text-green-400">98%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center space-y-2">
                  <div className="flex justify-center">
                    <div className="w-12 h-12 rounded-full bg-quasar-blue/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-quasar-blue" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Financial Solutions
            </h2>
            <p className="text-lg text-gray-600">
              From investment advisory to corporate restructuring, we provide end-to-end financial services 
              that drive sustainable business growth and transformation.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 rounded-lg bg-quasar-blue/10 flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6 text-quasar-blue" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-quasar-blue hover:bg-quasar-blue/90" asChild>
              <Link to="/services">
                Explore All Services <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-lg text-gray-600">
              See what our clients say about our investment advisory and restructuring services.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-center gap-1 mb-4">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <blockquote className="text-gray-700 mb-6 italic">
                    "{testimonial.content}"
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-quasar-blue to-quasar-gold flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-gray-600 text-sm">{testimonial.position}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-quasar-blue to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Get expert financial advisory services tailored to your business needs. 
            Let's discuss how we can help you achieve sustainable growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-quasar-blue hover:bg-gray-100" asChild>
              <Link to="/contact">
                Schedule Consultation <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
              <Link to="/about">
                Learn About Us
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;