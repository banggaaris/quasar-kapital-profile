import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { TrendingUp, Shield, Target, Award, Users, Calendar } from 'lucide-react';

const AboutPage = () => {
  const timeline = [
    {
      year: '2008',
      title: 'Company Founded',
      description: 'PT Quasar Kapital established with a vision to transform Indonesian business landscape through strategic financial advisory.'
    },
    {
      year: '2012',
      title: 'Expansion Phase',
      description: 'Expanded services to include corporate restructuring and opened new offices across major Indonesian cities.'
    },
    {
      year: '2016',
      title: 'International Recognition',
      description: 'Received prestigious awards for excellence in investment advisory and became a trusted partner for multinational corporations.'
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Launched digital advisory platform and enhanced service delivery with cutting-edge technology solutions.'
    },
    {
      year: '2023',
      title: 'Market Leadership',
      description: 'Achieved market leadership position with over 500 successful client engagements and ₹50B+ assets under advisory.'
    }
  ];

  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in every engagement, delivering exceptional value and results for our clients.'
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'We maintain the highest ethical standards and transparency in all our business relationships and practices.'
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'We continuously innovate our services and methodologies to stay ahead of market trends and client needs.'
    },
    {
      icon: Users,
      title: 'Partnership',
      description: 'We build long-term partnerships with our clients, working together to achieve sustainable business growth.'
    }
  ];

  const achievements = [
    {
      icon: Award,
      title: 'Best Advisory Firm 2023',
      organization: 'Indonesian Financial Services Authority'
    },
    {
      icon: TrendingUp,
      title: 'Top Investment Advisory',
      organization: 'Asia Finance Awards'
    },
    {
      icon: Shield,
      title: 'Excellence in Restructuring',
      organization: 'Corporate Governance Institute'
    },
    {
      icon: Users,
      title: 'Client Satisfaction Award',
      organization: 'Business Excellence Council'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-quasar-blue/10 text-quasar-blue border-quasar-blue/20 hover:bg-quasar-blue/20 mb-6">
              About PT Quasar Kapital
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Transforming Indonesian Business Through
              <span className="block text-quasar-blue">Strategic Financial Solutions</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Since 2008, we have been the trusted partner for Indonesia's leading corporations, 
              providing innovative investment advisory and restructuring services that drive sustainable growth 
              and create lasting value.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-lg bg-quasar-blue/10 flex items-center justify-center mb-6">
                  <Target className="w-6 h-6 text-quasar-blue" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To empower Indonesian businesses with world-class financial advisory services, 
                  enabling them to navigate complex market challenges, optimize their financial performance, 
                  and achieve sustainable growth through strategic insights and innovative solutions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-lg bg-quasar-gold/10 flex items-center justify-center mb-6">
                  <TrendingUp className="w-6 h-6 text-quasar-gold" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To be recognized as Southeast Asia's premier investment and restructuring advisory firm, 
                  known for our expertise, integrity, and commitment to creating exceptional value for our clients, 
                  stakeholders, and the broader business community.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-lg text-gray-600">
              A timeline of our growth, achievements, and commitment to excellence in financial advisory services.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-quasar-blue/30"></div>
              
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'} mb-12`}>
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card className="border-0 shadow-md">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="w-4 h-4 text-quasar-blue" />
                          <span className="text-quasar-blue font-semibold">{item.year}</span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-quasar-blue rounded-full border-4 border-white shadow-md z-10"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600">
              The principles that guide our work and define our commitment to excellence in every client engagement.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-full bg-quasar-blue/10 flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-8 h-8 text-quasar-blue" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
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
              Our commitment to excellence has been recognized by leading industry organizations and regulatory bodies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-quasar-gold/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-quasar-gold" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">{achievement.title}</h3>
                    <p className="text-gray-600 text-sm">{achievement.organization}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-20 bg-quasar-blue text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-blue-200">Years of Excellence</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-200">Clients Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">₹50B+</div>
              <div className="text-blue-200">Assets Under Advisory</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-blue-200">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;