import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Award, Shield, Building2, Users, Globe, CheckCircle, Calendar, Star, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

const CredentialsPage = () => {
  const certifications = [
    {
      title: 'Licensed Investment Advisor',
      issuer: 'Otoritas Jasa Keuangan (OJK)',
      year: '2008',
      description: 'Official license to provide investment advisory services in Indonesia',
      type: 'Regulatory License',
      icon: Shield,
      status: 'Active'
    },
    {
      title: 'Certified Financial Planner (CFP)',
      issuer: 'Financial Planning Association of Indonesia',
      year: '2010',
      description: 'Professional certification for comprehensive financial planning services',
      type: 'Professional Certification',
      icon: Award,
      status: 'Active'
    },
    {
      title: 'CFA Institute Member',
      issuer: 'CFA Institute',
      year: '2009',
      description: 'Chartered Financial Analyst professional membership and designation',
      type: 'Professional Designation',
      icon: Star,
      status: 'Active'
    },
    {
      title: 'ISO 9001:2015 Quality Management',
      issuer: 'International Organization for Standardization',
      year: '2018',
      description: 'Quality management system certification for service excellence',
      type: 'Quality Certification',
      icon: CheckCircle,
      status: 'Active'
    }
  ];

  const awards = [
    {
      year: '2023',
      title: 'Best Investment Advisory Firm',
      organization: 'Indonesian Financial Services Authority',
      description: 'Recognized for excellence in providing investment advisory services to Indonesian businesses',
      category: 'Industry Excellence'
    },
    {
      year: '2023',
      title: 'Outstanding Restructuring Advisory',
      organization: 'Asia Finance Awards',
      description: 'Awarded for successful corporate restructuring initiatives across Southeast Asia',
      category: 'Advisory Excellence'
    },
    {
      year: '2022',
      title: 'Top Financial Advisory Firm',
      organization: 'Jakarta Business Review',
      description: 'Ranked among top 10 financial advisory firms in Indonesia',
      category: 'Market Recognition'
    },
    {
      year: '2022',
      title: 'Excellence in Client Service',
      organization: 'Business Excellence Council',
      description: 'Recognition for exceptional client satisfaction and service delivery',
      category: 'Service Quality'
    },
    {
      year: '2021',
      title: 'Innovation in Financial Advisory',
      organization: 'FinTech Indonesia Association',
      description: 'Honored for innovative digital advisory solutions and client engagement platforms',
      category: 'Innovation'
    },
    {
      year: '2021',
      title: 'Sustainable Finance Leader',
      organization: 'Green Finance Initiative',
      description: 'Leading sustainable and responsible investment advisory practices',
      category: 'Sustainability'
    }
  ];

  const memberships = [
    {
      organization: 'Indonesian Investment Management Association (AAPERD)',
      role: 'Active Member',
      since: '2008',
      description: 'Professional association of investment managers in Indonesia'
    },
    {
      organization: 'CFA Institute',
      role: 'Charter Holder',
      since: '2009',
      description: 'Global association of investment professionals'
    },
    {
      organization: 'Financial Planning Association of Indonesia',
      role: 'Board Member',
      since: '2015',
      description: 'National organization for financial planning professionals'
    },
    {
      organization: 'Asia Pacific Risk Management Institute',
      role: 'Advisory Member',
      since: '2017',
      description: 'Regional institute for risk management excellence'
    }
  ];

  const compliance = [
    {
      standard: 'Anti-Money Laundering (AML)',
      status: 'Fully Compliant',
      description: 'Comprehensive AML policies and procedures in place',
      lastReview: '2024'
    },
    {
      standard: 'Know Your Customer (KYC)',
      status: 'Fully Compliant',
      description: 'Robust client identification and verification processes',
      lastReview: '2024'
    },
    {
      standard: 'Data Protection Regulation',
      status: 'Fully Compliant',
      description: 'Full compliance with Indonesian data protection laws',
      lastReview: '2024'
    },
    {
      standard: 'Financial Services Regulation',
      status: 'Fully Compliant',
      description: 'Adherence to all applicable financial services regulations',
      lastReview: '2024'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-quasar-blue/10 text-quasar-blue border-quasar-blue/20 hover:bg-quasar-blue/20 mb-6">
              Professional Credentials & Recognition
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Trusted Excellence in
              <span className="block text-quasar-blue">Financial Advisory</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Our credentials, certifications, and industry recognition demonstrate our commitment to 
              maintaining the highest standards of professional excellence and regulatory compliance.
            </p>
          </div>
        </div>
      </section>

      {/* Professional Certifications */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Professional Certifications</h2>
            <p className="text-lg text-gray-600">
              Our team maintains the highest professional standards through continuous education and certification.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-12 h-12 rounded-lg bg-quasar-blue/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-quasar-blue" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold text-gray-900">{cert.title}</h3>
                          <Badge className="bg-green-100 text-green-800 text-xs">{cert.status}</Badge>
                        </div>
                        <p className="text-quasar-blue font-medium text-sm mb-2">{cert.issuer}</p>
                        <p className="text-gray-600 text-sm mb-4">{cert.description}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            <span>Since {cert.year}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {cert.type}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Awards & Recognition</h2>
            <p className="text-lg text-gray-600">
              Industry recognition for our excellence in investment advisory and restructuring services.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {awards.map((award, index) => (
                <Card key={index} className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-quasar-gold/10 flex items-center justify-center flex-shrink-0">
                        <Trophy className="w-8 h-8 text-quasar-gold" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-gray-900">{award.title}</h3>
                          <Badge className="bg-quasar-gold/20 text-quasar-gold border-quasar-gold/30">
                            {award.year}
                          </Badge>
                        </div>
                        <p className="text-quasar-blue font-medium mb-2">{award.organization}</p>
                        <p className="text-gray-600 leading-relaxed">{award.description}</p>
                        <div className="mt-3">
                          <Badge variant="outline" className="text-xs">
                            {award.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Professional Memberships */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Professional Memberships</h2>
            <p className="text-lg text-gray-600">
              Active participation in professional organizations and industry associations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {memberships.map((membership, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-quasar-blue/10 flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5 text-quasar-blue" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 mb-1">{membership.organization}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="text-xs">
                          {membership.role}
                        </Badge>
                        <span className="text-xs text-gray-500">Since {membership.since}</span>
                      </div>
                      <p className="text-gray-600 text-sm">{membership.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Regulatory Compliance */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Regulatory Compliance</h2>
            <p className="text-lg text-gray-600">
              Full compliance with all applicable laws, regulations, and industry standards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {compliance.map((item, index) => (
              <Card key={index} className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-gray-900">{item.standard}</h3>
                    <Badge className="bg-green-100 text-green-800">
                      {item.status}
                    </Badge>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Calendar className="w-3 h-3" />
                    <span>Last reviewed: {item.lastReview}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Security */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <div>
                <div className="w-16 h-16 rounded-full bg-quasar-blue/10 flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-quasar-blue" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-2">100%</div>
                <div className="text-gray-600 text-sm">Regulatory Compliance</div>
              </div>
              <div>
                <div className="w-16 h-16 rounded-full bg-quasar-blue/10 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-quasar-blue" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-2">15+</div>
                <div className="text-gray-600 text-sm">Professional Awards</div>
              </div>
              <div>
                <div className="w-16 h-16 rounded-full bg-quasar-blue/10 flex items-center justify-center mx-auto mb-4">
                  <Building2 className="w-8 h-8 text-quasar-blue" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-2">15+</div>
                <div className="text-gray-600 text-sm">Years Licensed</div>
              </div>
              <div>
                <div className="w-16 h-16 rounded-full bg-quasar-blue/10 flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-quasar-blue" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-2">10+</div>
                <div className="text-gray-600 text-sm">Professional Memberships</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-quasar-blue to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Trust in Our Professional Excellence
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Our credentials and industry recognition reflect our commitment to providing 
            you with the highest quality financial advisory services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-quasar-blue hover:bg-gray-100" asChild>
              <Link to="/contact">
                Schedule Consultation
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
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

export default CredentialsPage;