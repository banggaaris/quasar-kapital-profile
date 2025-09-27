import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Star, Quote, Building2, TrendingUp, Target, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ClientsPage = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Ahmad Santoso',
      position: 'CEO',
      company: 'Tech Innovate Indonesia',
      industry: 'Technology',
      image: '/api/placeholder/80/80',
      rating: 5,
      testimonial: 'PT Quasar Kapital transformed our financial strategy completely. Their expertise in restructuring helped us navigate through challenging times and achieve remarkable 300% growth. The team\'s professionalism and deep market insights were invaluable to our success.',
      project: 'Corporate Restructuring & Growth Strategy',
      results: ['300% revenue growth', 'Debt reduced by 40%', 'Successfully raised $5M Series A']
    },
    {
      id: 2,
      name: 'Maria Sari',
      position: 'CFO',
      company: 'Global Manufacturing Ltd',
      industry: 'Manufacturing',
      image: '/api/placeholder/80/80',
      rating: 5,
      testimonial: 'Working with PT Quasar Kapital was a game-changer for our company. Their investment advisory services helped us optimize our capital allocation and expand into new markets. Professional, reliable, and results-driven - the best advisory firm we have worked with.',
      project: 'Investment Strategy & Market Expansion',
      results: ['Expanded to 3 new markets', 'ROI increased by 45%', 'Optimized capital structure']
    },
    {
      id: 3,
      name: 'Dr. Bambang Kusuma',
      position: 'Managing Director',
      company: 'Healthcare Solutions Group',
      industry: 'Healthcare',
      image: '/api/placeholder/80/80',
      rating: 5,
      testimonial: 'The strategic consulting services provided by PT Quasar Kapital were instrumental in our successful acquisition of three healthcare facilities. Their due diligence process was thorough and their M&A advisory was exceptional.',
      project: 'M&A Advisory & Strategic Consulting',
      results: ['3 successful acquisitions', 'Market share increased by 25%', 'Operational efficiency improved by 30%']
    },
    {
      id: 4,
      name: 'Lisa Wijaya',
      position: 'Founder',
      company: 'Green Energy Solutions',
      industry: 'Energy',
      image: '/api/placeholder/80/80',
      rating: 5,
      testimonial: 'PT Quasar Kapital\'s sustainable finance expertise helped us secure funding for our renewable energy projects. Their network of investors and deep understanding of the energy sector made all the difference.',
      project: 'Sustainable Finance & Capital Raising',
      results: ['$10M funding secured', '5 renewable projects launched', 'Carbon footprint reduced by 60%']
    },
    {
      id: 5,
      name: 'Robert Tan',
      position: 'Chairman',
      company: 'Pacific Real Estate Holdings',
      industry: 'Real Estate',
      image: '/api/placeholder/80/80',
      rating: 5,
      testimonial: 'The family office services provided by PT Quasar Kapital have been outstanding. They helped us restructure our investment portfolio and plan for succession, ensuring our wealth is preserved for future generations.',
      project: 'Family Office & Wealth Management',
      results: ['Portfolio diversified across 8 sectors', '15% annual returns', 'Succession plan implemented']
    },
    {
      id: 6,
      name: 'Sandra Putri',
      position: 'CEO',
      company: 'Digital Commerce Indonesia',
      industry: 'E-commerce',
      image: '/api/placeholder/80/80',
      rating: 5,
      testimonial: 'PT Quasar Kapital guided us through our IPO process with exceptional expertise. Their capital markets knowledge and investor relations support were crucial for our successful public listing.',
      project: 'IPO Advisory & Capital Markets',
      results: ['Successfully completed IPO', '$25M capital raised', 'Stock price increased 40% post-IPO']
    }
  ];

  const caseStudies = [
    {
      title: 'Manufacturing Company Turnaround',
      industry: 'Manufacturing',
      challenge: 'A leading manufacturing company faced severe financial distress with declining revenues and mounting debt.',
      solution: 'Comprehensive restructuring plan including debt renegotiation, operational improvements, and strategic repositioning.',
      results: ['75% debt reduction', '150% revenue increase', 'Market leadership restored'],
      timeline: '18 months',
      icon: Building2
    },
    {
      title: 'Tech Startup Growth Strategy',
      industry: 'Technology',
      challenge: 'High-growth technology startup needed capital and strategic guidance for rapid expansion.',
      solution: 'Investment advisory, strategic planning, and capital raising support with investor introductions.',
      results: ['$15M Series B raised', '200% user growth', 'International expansion achieved'],
      timeline: '12 months',
      icon: TrendingUp
    },
    {
      title: 'Healthcare Sector M&A',
      industry: 'Healthcare',
      challenge: 'Healthcare provider sought to acquire competitors and consolidate market position.',
      solution: 'M&A advisory including target identification, due diligence, valuation, and deal structuring.',
      results: ['4 successful acquisitions', '35% market share increase', '$50M in synergies realized'],
      timeline: '24 months',
      icon: Target
    }
  ];

  const clientLogos = [
    { name: 'Tech Innovate Indonesia', industry: 'Technology' },
    { name: 'Global Manufacturing Ltd', industry: 'Manufacturing' },
    { name: 'Healthcare Solutions Group', industry: 'Healthcare' },
    { name: 'Green Energy Solutions', industry: 'Energy' },
    { name: 'Pacific Real Estate Holdings', industry: 'Real Estate' },
    { name: 'Digital Commerce Indonesia', industry: 'E-commerce' },
    { name: 'Indonesia Banking Corp', industry: 'Financial Services' },
    { name: 'Archipelago Mining Company', industry: 'Mining' },
    { name: 'Smart Logistics Solutions', industry: 'Logistics' },
    { name: 'Premium Hospitality Group', industry: 'Hospitality' },
    { name: 'Innovative Pharma Indonesia', industry: 'Pharmaceuticals' },
    { name: 'Sustainable Agriculture Co', industry: 'Agriculture' }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-quasar-blue/10 text-quasar-blue border-quasar-blue/20 hover:bg-quasar-blue/20 mb-6">
              Client Success Stories
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Trusted by Indonesia's
              <span className="block text-quasar-blue">Leading Businesses</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Our clients' success is our greatest achievement. Discover how we've helped businesses 
              across diverse industries transform their financial strategies and achieve remarkable growth.
            </p>
          </div>
        </div>
      </section>

      {/* Client Statistics */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-quasar-blue mb-2">500+</div>
              <div className="text-gray-600">Satisfied Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-quasar-blue mb-2">₹50B+</div>
              <div className="text-gray-600">Assets Under Advisory</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-quasar-blue mb-2">98%</div>
              <div className="text-gray-600">Client Retention Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-quasar-blue mb-2">15+</div>
              <div className="text-gray-600">Industries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-lg text-gray-600">
              Real stories from business leaders who have transformed their companies with our advisory services.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex items-center gap-1 mb-6">
                    {[1,2,3,4,5].map(i => (
                      <Star 
                        key={i} 
                        className={`w-5 h-5 ${i <= testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>

                  <div className="relative mb-6">
                    <Quote className="w-8 h-8 text-quasar-blue/20 absolute -top-2 -left-2" />
                    <blockquote className="text-gray-700 leading-relaxed pl-6 italic">
                      {testimonial.testimonial}
                    </blockquote>
                  </div>

                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-quasar-blue to-quasar-gold flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-gray-900">{testimonial.name}</div>
                      <div className="text-quasar-blue font-medium">{testimonial.position}</div>
                      <div className="text-gray-600 text-sm">{testimonial.company}</div>
                      <Badge variant="outline" className="mt-1 text-xs">
                        {testimonial.industry}
                      </Badge>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Project: {testimonial.project}</h4>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-gray-700 mb-2">Key Results:</p>
                      {testimonial.results.map((result, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-quasar-blue rounded-full flex-shrink-0" />
                          {result}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Success Case Studies</h2>
            <p className="text-lg text-gray-600">
              In-depth analysis of how we've helped businesses overcome challenges and achieve exceptional results.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {caseStudies.map((study, index) => {
              const Icon = study.icon;
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 rounded-lg bg-quasar-blue/10 flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6 text-quasar-blue" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{study.title}</h3>
                    <Badge variant="outline" className="mb-4">
                      {study.industry}
                    </Badge>

                    <div className="space-y-4 mb-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Challenge</h4>
                        <p className="text-gray-600 text-sm">{study.challenge}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Solution</h4>
                        <p className="text-gray-600 text-sm">{study.solution}</p>
                      </div>
                    </div>

                    <div className="bg-green-50 rounded-lg p-4 mb-4">
                      <h4 className="font-semibold text-gray-900 mb-3">Results Achieved</h4>
                      <div className="space-y-2">
                        {study.results.map((result, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0" />
                            <span className="text-gray-700">{result}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>Timeline: {study.timeline}</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Valued Clients</h2>
            <p className="text-lg text-gray-600">
              Proud to serve leading companies across diverse industries throughout Indonesia.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {clientLogos.map((client, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center mx-auto mb-4">
                    <Building2 className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">{client.name}</h3>
                  <Badge variant="outline" className="text-xs">
                    {client.industry}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Success Metrics */}
      <section className="py-20 bg-quasar-blue text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Delivering Measurable Results
            </h2>
            <p className="text-lg mb-12 opacity-90">
              Our success is measured by the tangible impact we create for our clients.
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl font-bold mb-2">85%</div>
                <div className="text-blue-200">Average ROI Improvement</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">60%</div>
                <div className="text-blue-200">Debt Reduction Average</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">150%</div>
                <div className="text-blue-200">Average Revenue Growth</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">90%</div>
                <div className="text-blue-200">Project Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Ready to Join Our Success Stories?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Discover how our financial advisory expertise can transform your business. 
            Let's create your success story together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-quasar-blue hover:bg-quasar-blue/90" asChild>
              <Link to="/contact">
                Start Your Journey <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/services">
                Our Services
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClientsPage;