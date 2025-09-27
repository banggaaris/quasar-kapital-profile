import { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  TrendingUp, Shield, Target, Building2, FileText, Users, 
  CheckCircle, ArrowRight, PieChart, BarChart3, Calculator, 
  Briefcase, Globe, Zap 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesPage = () => {
  const [activeService, setActiveService] = useState('investment');

  const mainServices = [
    {
      id: 'investment',
      icon: TrendingUp,
      title: 'Investment Advisory',
      description: 'Strategic investment planning and portfolio management services to optimize your financial performance and achieve sustainable growth.',
      features: [
        'Investment Strategy Development',
        'Portfolio Management & Optimization', 
        'Asset Allocation Planning',
        'Risk Assessment & Management',
        'Market Research & Analysis',
        'Performance Monitoring & Reporting'
      ],
      benefits: [
        'Maximize return on investments',
        'Reduce portfolio risk exposure',
        'Access to exclusive investment opportunities',
        'Expert market insights and analysis'
      ],
      process: [
        'Initial consultation and goal assessment',
        'Risk profile evaluation and investment strategy design',
        'Portfolio implementation and ongoing management',
        'Regular performance reviews and strategy adjustments'
      ]
    },
    {
      id: 'restructuring',
      icon: Shield,
      title: 'Restructuring Services',
      description: 'Comprehensive financial restructuring solutions for businesses facing financial challenges or seeking operational transformation.',
      features: [
        'Debt Restructuring & Negotiation',
        'Corporate Reorganization',
        'Turnaround Management',
        'Financial Recovery Planning',
        'Stakeholder Communication',
        'Operational Efficiency Improvement'
      ],
      benefits: [
        'Restore financial stability',
        'Preserve business operations',
        'Maintain stakeholder relationships',
        'Position for sustainable growth'
      ],
      process: [
        'Financial health assessment and situation analysis',
        'Restructuring strategy development and stakeholder alignment',
        'Implementation of restructuring plan with ongoing support',
        'Performance monitoring and adjustment as needed'
      ]
    },
    {
      id: 'consulting',
      icon: Target,
      title: 'Strategic Consulting',
      description: 'Expert guidance on mergers, acquisitions, and strategic business decisions to accelerate growth and create value.',
      features: [
        'M&A Advisory & Transaction Support',
        'Due Diligence Services',
        'Business Valuation',
        'Strategic Planning & Execution',
        'Market Entry Strategy',
        'Digital Transformation Advisory'
      ],
      benefits: [
        'Make informed strategic decisions',
        'Accelerate growth through acquisitions',
        'Optimize business operations',
        'Access to strategic networks and partnerships'
      ],
      process: [
        'Strategic assessment and opportunity identification',
        'Detailed analysis and strategy formulation',
        'Implementation planning and execution support',
        'Post-implementation monitoring and optimization'
      ]
    }
  ];

  const specializedServices = [
    {
      icon: Building2,
      title: 'Corporate Finance',
      description: 'Capital raising, IPO advisory, and corporate financing solutions.',
      features: ['Capital Structure Optimization', 'IPO Preparation & Advisory', 'Debt & Equity Financing', 'Financial Modeling']
    },
    {
      icon: PieChart,
      title: 'Risk Management',
      description: 'Comprehensive risk assessment and mitigation strategies.',
      features: ['Credit Risk Assessment', 'Market Risk Analysis', 'Operational Risk Management', 'Regulatory Compliance']
    },
    {
      icon: Users,
      title: 'Family Office Services',
      description: 'Wealth management and advisory services for high-net-worth families.',
      features: ['Wealth Preservation', 'Estate Planning', 'Succession Planning', 'Investment Management']
    },
    {
      icon: Globe,
      title: 'Cross-Border Transactions',
      description: 'International investment and M&A advisory services.',
      features: ['International M&A', 'Foreign Investment Advisory', 'Currency Risk Management', 'Regulatory Guidance']
    }
  ];

  const industries = [
    { name: 'Manufacturing', icon: Building2, description: 'Heavy industry, automotive, and consumer goods' },
    { name: 'Technology', icon: Zap, description: 'Software, hardware, and digital transformation' },
    { name: 'Financial Services', icon: Briefcase, description: 'Banking, insurance, and fintech' },
    { name: 'Healthcare', icon: Shield, description: 'Pharmaceuticals, medical devices, and healthcare services' },
    { name: 'Energy & Resources', icon: BarChart3, description: 'Oil & gas, renewable energy, and mining' },
    { name: 'Real Estate', icon: Building2, description: 'Commercial and residential property development' }
  ];

  const getActiveService = () => mainServices.find(service => service.id === activeService);
  const service = getActiveService();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-quasar-blue/10 text-quasar-blue border-quasar-blue/20 hover:bg-quasar-blue/20 mb-6">
              Professional Financial Advisory Services
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Comprehensive Solutions for
              <span className="block text-quasar-blue">Strategic Financial Success</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              From investment advisory to corporate restructuring, we provide end-to-end financial services 
              that drive sustainable business growth and create lasting value for our clients.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services - Interactive Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Core Services</h2>
            <p className="text-lg text-gray-600">
              Specialized expertise across investment advisory, restructuring, and strategic consulting services.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {mainServices.map((svc) => {
              const Icon = svc.icon;
              const isActive = activeService === svc.id;
              return (
                <Card 
                  key={svc.id} 
                  className={`border-2 cursor-pointer transition-all duration-300 hover:shadow-lg ${
                    isActive ? 'border-quasar-blue shadow-lg' : 'border-gray-200 hover:border-quasar-blue/50'
                  }`}
                  onClick={() => setActiveService(svc.id)}
                >
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                      isActive ? 'bg-quasar-blue text-white' : 'bg-quasar-blue/10 text-quasar-blue'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{svc.title}</h3>
                    <p className="text-gray-600 text-sm">{svc.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Detailed Service Information */}
          {service && (
            <Card className="border-0 shadow-xl">
              <CardContent className="p-8 lg:p-12">
                <div className="grid lg:grid-cols-2 gap-12">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-lg bg-quasar-blue flex items-center justify-center">
                        <service.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-gray-900">{service.title}</h3>
                        <p className="text-gray-600">Comprehensive Solutions</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 leading-relaxed mb-8">{service.description}</p>

                    <Tabs defaultValue="features" className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="features">Features</TabsTrigger>
                        <TabsTrigger value="benefits">Benefits</TabsTrigger>
                        <TabsTrigger value="process">Process</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="features" className="space-y-4 mt-6">
                        <h4 className="font-semibold text-gray-900 mb-4">Service Features</h4>
                        <div className="grid gap-3">
                          {service.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                              <span className="text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="benefits" className="space-y-4 mt-6">
                        <h4 className="font-semibold text-gray-900 mb-4">Key Benefits</h4>
                        <div className="grid gap-3">
                          {service.benefits.map((benefit, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-quasar-blue rounded-full flex-shrink-0" />
                              <span className="text-gray-700">{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="process" className="space-y-4 mt-6">
                        <h4 className="font-semibold text-gray-900 mb-4">Our Process</h4>
                        <div className="space-y-4">
                          {service.process.map((step, idx) => (
                            <div key={idx} className="flex items-start gap-4">
                              <div className="w-8 h-8 bg-quasar-blue text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                                {idx + 1}
                              </div>
                              <div className="pt-1">
                                <span className="text-gray-700">{step}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </TabsContent>
                    </Tabs>
                  </div>

                  <div className="bg-gray-50 rounded-2xl p-8">
                    <h4 className="text-xl font-bold text-gray-900 mb-6">Ready to Get Started?</h4>
                    <p className="text-gray-600 mb-6">
                      Schedule a consultation with our experts to discuss how we can help transform your business.
                    </p>
                    <div className="space-y-4">
                      <Button className="w-full bg-quasar-blue hover:bg-quasar-blue/90" asChild>
                        <Link to="/contact">
                          Schedule Consultation <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="outline" className="w-full" asChild>
                        <Link to="/team">
                          Meet Our Experts
                        </Link>
                      </Button>
                    </div>
                    <div className="mt-8 pt-6 border-t">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-quasar-blue mb-2">₹50B+</div>
                        <div className="text-sm text-gray-600">Assets Under Advisory</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Specialized Services */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Specialized Services</h2>
            <p className="text-lg text-gray-600">
              Additional expertise across corporate finance, risk management, and specialized advisory services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specializedServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-quasar-gold/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-quasar-gold" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{service.description}</p>
                    <div className="space-y-1">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-quasar-gold rounded-full flex-shrink-0" />
                          <span className="text-xs text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Industries We Serve</h2>
            <p className="text-lg text-gray-600">
              Our expertise spans across diverse industries, providing tailored solutions for sector-specific challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-quasar-blue/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-quasar-blue" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{industry.name}</h3>
                    <p className="text-gray-600 text-sm">{industry.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-quasar-blue to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Transform Your Financial Strategy?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Our team of experts is ready to provide you with customized financial solutions 
            that align with your business objectives and drive sustainable growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-quasar-blue hover:bg-gray-100" asChild>
              <Link to="/contact">
                Get Started Today <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
              <Link to="/credentials">
                View Our Credentials
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;