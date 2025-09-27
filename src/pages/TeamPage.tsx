import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Linkedin, Mail, Award, BookOpen, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const TeamPage = () => {
  const leadership = [
    {
      name: 'Dr. Bambang Wijaya',
      position: 'Founder & Managing Director',
      image: '/api/placeholder/300/400',
      bio: 'Dr. Bambang brings over 25 years of experience in investment banking and corporate finance. He holds a PhD in Economics from University of Indonesia and has led numerous high-profile restructuring deals across Southeast Asia.',
      specialties: ['Investment Strategy', 'Corporate Restructuring', 'M&A Advisory'],
      education: ['PhD Economics - University of Indonesia', 'MBA Finance - London Business School'],
      achievements: ['Indonesia Finance Leader of the Year 2022', '50+ successful M&A transactions', 'Board member of Indonesian Investment Association'],
      linkedin: '#',
      email: 'bambang.wijaya@quasarkapital.id'
    },
    {
      name: 'Sarah Chen',
      position: 'Chief Investment Officer',
      image: '/api/placeholder/300/400',
      bio: 'Sarah is a seasoned investment professional with 18+ years in asset management and investment advisory. She previously worked at Goldman Sachs and McKinsey, bringing international best practices to Indonesian markets.',
      specialties: ['Portfolio Management', 'Risk Assessment', 'Capital Markets'],
      education: ['MSc Finance - Stanford University', 'CFA Charterholder'],
      achievements: ['Top 40 Under 40 Finance Leaders Asia', 'Managed $5B+ investment portfolios', 'Expert speaker at international conferences'],
      linkedin: '#',
      email: 'sarah.chen@quasarkapital.id'
    },
    {
      name: 'Ahmad Pratama',
      position: 'Head of Restructuring',
      image: '/api/placeholder/300/400',
      bio: 'Ahmad specializes in corporate restructuring and turnaround management. With 15+ years of experience, he has successfully guided 100+ companies through financial restructuring and business transformation.',
      specialties: ['Debt Restructuring', 'Turnaround Management', 'Financial Recovery'],
      education: ['Master of Business Law - University of Indonesia', 'Advanced Management Program - Harvard Business School'],
      achievements: ['Restructuring Deal of the Year 2023', 'Successfully restructured $2B+ in corporate debt', 'Industry expert in Indonesian bankruptcy law'],
      linkedin: '#',
      email: 'ahmad.pratama@quasarkapital.id'
    }
  ];

  const seniorTeam = [
    {
      name: 'Lisa Sari',
      position: 'Senior Director, Investment Advisory',
      specialties: ['Private Equity', 'Venture Capital', 'Growth Strategy'],
      experience: '12+ years'
    },
    {
      name: 'Michael Tan',
      position: 'Senior Director, Corporate Finance',
      specialties: ['Capital Raising', 'IPO Advisory', 'Financial Modeling'],
      experience: '14+ years'
    },
    {
      name: 'Rina Dewi',
      position: 'Director, Risk Management',
      specialties: ['Credit Risk', 'Market Risk', 'Regulatory Compliance'],
      experience: '10+ years'
    },
    {
      name: 'David Kurniawan',
      position: 'Director, M&A Advisory',
      specialties: ['Mergers & Acquisitions', 'Due Diligence', 'Valuation'],
      experience: '11+ years'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-quasar-blue/10 text-quasar-blue border-quasar-blue/20 hover:bg-quasar-blue/20 mb-6">
              Our Leadership Team
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Meet the Experts Behind
              <span className="block text-quasar-blue">PT Quasar Kapital</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Our team combines decades of experience in investment banking, corporate finance, and business transformation. 
              We bring world-class expertise and local market insights to every client engagement.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Leadership Team</h2>
            <p className="text-lg text-gray-600">
              Our senior leadership brings together extensive experience from top-tier financial institutions and advisory firms.
            </p>
          </div>

          <div className="space-y-16">
            {leadership.map((leader, index) => (
              <Card key={index} className="border-0 shadow-lg overflow-hidden">
                <CardContent className="p-0">
                  <div className={`grid lg:grid-cols-2 gap-8 ${index % 2 === 1 ? 'lg:grid-cols-2' : ''}`}>
                    <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                      <div className="aspect-[3/4] bg-gray-200 rounded-lg overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-br from-quasar-blue/20 to-quasar-gold/20 flex items-center justify-center">
                          <div className="text-6xl font-bold text-gray-400">
                            {leader.name.split(' ').map(n => n[0]).join('')}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className={`flex flex-col justify-center p-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">{leader.name}</h3>
                          <p className="text-quasar-blue font-semibold mb-4">{leader.position}</p>
                          <p className="text-gray-600 leading-relaxed">{leader.bio}</p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Specialties</h4>
                          <div className="flex flex-wrap gap-2">
                            {leader.specialties.map((specialty, idx) => (
                              <Badge key={idx} variant="secondary" className="bg-quasar-blue/10 text-quasar-blue">
                                {specialty}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                            <BookOpen className="w-4 h-4" />
                            Education
                          </h4>
                          <ul className="text-gray-600 text-sm space-y-1">
                            {leader.education.map((edu, idx) => (
                              <li key={idx}>• {edu}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                            <Award className="w-4 h-4" />
                            Key Achievements
                          </h4>
                          <ul className="text-gray-600 text-sm space-y-1">
                            {leader.achievements.map((achievement, idx) => (
                              <li key={idx}>• {achievement}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex gap-3 pt-4">
                          <Button variant="outline" size="sm" className="border-quasar-blue text-quasar-blue hover:bg-quasar-blue hover:text-white">
                            <Linkedin className="w-4 h-4 mr-2" />
                            LinkedIn
                          </Button>
                          <Button variant="outline" size="sm" className="border-gray-300">
                            <Mail className="w-4 h-4 mr-2" />
                            Contact
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Senior Team */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Senior Team</h2>
            <p className="text-lg text-gray-600">
              Our senior professionals bring specialized expertise across all areas of investment advisory and corporate finance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {seniorTeam.map((member, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-quasar-blue to-quasar-gold flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-quasar-blue text-sm font-medium mb-3">{member.position}</p>
                  <p className="text-gray-600 text-xs mb-4">{member.experience}</p>
                  
                  <div className="space-y-1">
                    {member.specialties.map((specialty, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs bg-gray-100 text-gray-700">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Team Excellence</h2>
            <p className="text-lg text-gray-600">
              Our team's collective expertise and achievements speak to our commitment to excellence.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="w-16 h-16 rounded-full bg-quasar-blue/10 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-quasar-blue" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">200+</div>
              <div className="text-gray-600">Years Combined Experience</div>
            </div>
            <div>
              <div className="w-16 h-16 rounded-full bg-quasar-blue/10 flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-quasar-blue" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">50+</div>
              <div className="text-gray-600">Industry Awards</div>
            </div>
            <div>
              <div className="w-16 h-16 rounded-full bg-quasar-blue/10 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-quasar-blue" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">15+</div>
              <div className="text-gray-600">Advanced Certifications</div>
            </div>
            <div>
              <div className="w-16 h-16 rounded-full bg-quasar-blue/10 flex items-center justify-center mx-auto mb-4">
                <Linkedin className="w-8 h-8 text-quasar-blue" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">1000+</div>
              <div className="text-gray-600">Professional Network</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-quasar-blue to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Work with Our Expert Team?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Our experienced professionals are ready to provide you with strategic financial advisory 
            services tailored to your specific business needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-quasar-blue hover:bg-gray-100" asChild>
              <Link to="/contact">
                Get In Touch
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

export default TeamPage;