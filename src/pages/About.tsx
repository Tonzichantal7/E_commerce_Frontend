// src/pages/AboutUs.tsx
import Footer from "../components/Footer";
import Header from "../components/Header";

const AboutUs = () => {
  return (
    <div className="bg-gray-50 text-gray-800">
      <Header />

      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-72 flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://kapee.presslayouts.com/wp-content/uploads/2019/07/about-us.jpg')",
        }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white">About Us</h1>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-semibold mb-6">About Kapee</h2>
        <p className="text-lg leading-relaxed mb-6">
          Welcome to Kapee theme. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Suspendisse eget consectetur purus, ac consectetur dui. Nam nec mauris id libero
          pharetra lacinia in eu lacus.
        </p>
        <ul className="grid md:grid-cols-2 gap-4 list-disc pl-6">
          <li>Lorem ipsum dolor sit amet</li>
          <li>Integer tempor mauris faucibus</li>
          <li>Sed molestie convallis aliquam</li>
        </ul>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-16 px-6">
        <h2 className="text-3xl font-semibold mb-6">Why Choose Us</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 border rounded-lg shadow">
            <h3 className="text-xl font-bold mb-2">Free Shipping</h3>
            <p>Praesent eget porttitor lectus. Integer molestie vehicula porttitor.</p>
          </div>
          <div className="p-6 border rounded-lg shadow">
            <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
            <p>Ante at gravida lacinia, lorem augue sodales erat, vitae vestibulum arcu.</p>
          </div>
          <div className="p-6 border rounded-lg shadow">
            <h3 className="text-xl font-bold mb-2">30 Days Returns</h3>
            <p>Quisque sit amet aliquam nulla. Integer molestie vehicula porttitor.</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-semibold mb-6">Kapee Features</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            "Fully Responsive",
            "Translation & RTL Ready",
            "Fastest Page Load",
            "Dedicated Support",
            "SEO Base Built-In",
            "No Coding Skills Required",
          ].map((feature, idx) => (
            <div key={idx} className="p-6 bg-gray-100 rounded-lg">
              <h3 className="text-xl font-bold mb-2">{feature}</h3>
              <p>Pellentesque maximus mattis ullamcorper. Nam feugiat neque placerat.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-100 py-16 px-6">
        <h2 className="text-3xl font-semibold mb-6">Our Clients Say</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            { name: "Alexander Alex", role: "Founder" },
            { name: "Melissa Smith", role: "Director" },
            { name: "Theo Lee", role: "CEO" },
            { name: "Rose Amly", role: "Product Manager" },
          ].map((client, idx) => (
            <div key={idx} className="p-6 bg-white rounded-lg shadow">
              <p className="italic mb-4">
                "Praesent eget porttitor lectus. Integer molestie vehicula porttitor."
              </p>
              <h4 className="font-bold">{client.name}</h4>
              <span className="text-sm text-gray-600">{client.role}</span>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;
