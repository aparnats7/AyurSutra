import { Leaf, Heart, Users, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="page-container">
      <section className="py-16 bg-gradient-to-br from-ayur-lightgreen to-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold text-ayur-darkgreen mb-4">About AyurSutra</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted partner in holistic Ayurvedic wellness and healing
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-ayur-darkgreen mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                AyurSutra is dedicated to bringing the ancient wisdom of Ayurveda to modern lives. 
                We combine traditional Ayurvedic practices with cutting-edge AI technology to provide 
                personalized wellness solutions that truly work.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our mission is to make authentic Ayurvedic care accessible to everyone, helping people 
                achieve balance, health, and harmony in their lives through natural healing methods.
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop" 
                alt="Ayurveda" 
                className="rounded-2xl shadow-lg"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-16">
            {[
              { icon: <Leaf />, title: 'Natural Healing', desc: 'Using time-tested herbal remedies' },
              { icon: <Heart />, title: 'Holistic Care', desc: 'Treating mind, body, and spirit' },
              { icon: <Users />, title: 'Expert Team', desc: 'Certified Ayurvedic practitioners' },
              { icon: <Award />, title: 'Proven Results', desc: 'Thousands of satisfied clients' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-ayur-green mb-3 flex justify-center">{item.icon}</div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="card bg-ayur-lightgreen">
            <h2 className="text-2xl font-bold text-ayur-darkgreen mb-4 text-center">Our Philosophy</h2>
            <p className="text-gray-700 text-center max-w-3xl mx-auto leading-relaxed">
              We believe in the power of nature to heal and restore balance. Ayurveda teaches us that 
              health is not merely the absence of disease, but a state of complete physical, mental, 
              and spiritual well-being. Through personalized care, natural remedies, and lifestyle 
              modifications, we help you achieve optimal health and vitality.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
