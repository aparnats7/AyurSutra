import { Link } from 'react-router-dom';
import { Leaf, Heart, Brain, Activity, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const features = [
    {
      icon: <Leaf className="h-8 w-8" />,
      title: 'Herbal Remedies',
      description: 'Natural healing with time-tested Ayurvedic herbs'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Holistic Wellness',
      description: 'Complete mind, body, and spirit balance'
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: 'Personalized Care',
      description: 'AI-powered recommendations based on your dosha'
    },
    {
      icon: <Activity className="h-8 w-8" />,
      title: 'Expert Guidance',
      description: 'Consultations with certified Ayurvedic practitioners'
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      text: 'AyurSutra helped me find balance in my life. The personalized recommendations were spot on!',
      rating: 5
    },
    {
      name: 'Rajesh Kumar',
      text: 'The therapies here are authentic and effective. I feel rejuvenated after every session.',
      rating: 5
    },
    {
      name: 'Anjali Desai',
      text: 'Best Ayurvedic wellness platform! The doctors are knowledgeable and caring.',
      rating: 5
    }
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-ayur-lightgreen to-white py-20">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl font-bold text-ayur-darkgreen mb-6">
                Discover Your Wellness Journey
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Experience the ancient wisdom of Ayurveda with modern AI-powered personalization. 
                Find balance, heal naturally, and transform your life.
              </p>
              <div className="flex space-x-4">
                <Link to="/assessment" className="btn-primary flex items-center">
                  Start Assessment
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link to="/therapies" className="btn-secondary">
                  Explore Therapies
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden md:block"
            >
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop" 
                alt="Ayurveda" 
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* What is AyurSutra */}
      <section className="py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-ayur-darkgreen mb-4">What is AyurSutra?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              AyurSutra is your comprehensive Ayurvedic wellness platform that combines ancient wisdom 
              with modern technology to provide personalized health recommendations and authentic therapies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card text-center"
              >
                <div className="text-ayur-green mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-ayur-darkgreen text-center mb-12">Our Approach</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-ayur-lightgreen rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌿</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Natural Herbs</h3>
              <p className="text-gray-600">
                We use only authentic, high-quality Ayurvedic herbs sourced from trusted suppliers.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-ayur-lightgreen rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🧘</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Yoga & Meditation</h3>
              <p className="text-gray-600">
                Personalized yoga practices and meditation techniques for holistic wellness.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-ayur-lightgreen rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🍃</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Lifestyle Balance</h3>
              <p className="text-gray-600">
                Comprehensive lifestyle recommendations tailored to your unique dosha type.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-ayur-darkgreen text-center mb-12">What Our Clients Say</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card"
              >
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-ayur-darkgreen">- {testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-ayur-green text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Begin Your Wellness Journey?</h2>
          <p className="text-xl mb-8">Take our free assessment and get personalized recommendations today!</p>
          <Link to="/register" className="bg-white text-ayur-green hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg inline-block transition">
            Get Started Free
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
