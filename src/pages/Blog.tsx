import React from 'react';
import { Calendar, User, Tag, ArrowRight } from 'lucide-react';

const BlogPage: React.FC = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Top 10 Fashion Trends for 2024",
      excerpt: "Discover the latest fashion trends that are dominating the runways and streets this year.",
      author: "Jane Doe",
      date: "2024-05-15",
      category: "Fashion",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=500",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Sustainable Shopping: How to Make Eco-Friendly Choices",
      excerpt: "Learn how to shop sustainably and make choices that benefit both you and the planet.",
      author: "John Smith",
      date: "2024-05-10",
      category: "Sustainability",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=500",
      readTime: "7 min read"
    },
    {
      id: 3,
      title: "The Art of Personal Styling",
      excerpt: "Explore the principles of personal styling and how to create a wardrobe that reflects your unique personality.",
      author: "Emily Johnson",
      date: "2024-05-05",
      category: "Style Guide",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=500",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Must-Have Accessories for Every Season",
      excerpt: "From summer hats to winter scarves, discover the accessories that complete every outfit.",
      author: "Michael Brown",
      date: "2024-04-30",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=500",
      readTime: "4 min read"
    },
    {
      id: 5,
      title: "Behind the Scenes: Our Design Process",
      excerpt: "Get an exclusive look at how our designers create the products you love.",
      author: "Sarah Wilson",
      date: "2024-04-25",
      category: "Behind the Scenes",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=500",
      readTime: "8 min read"
    },
    {
      id: 6,
      title: "Color Psychology in Fashion",
      excerpt: "Understand how colors affect mood and how to use them to enhance your personal style.",
      author: "David Lee",
      date: "2024-04-20",
      category: "Color Theory",
      image: "https://images.unsplash.com/photo-1506629905607-0b5b8b5b5b5b?q=80&w=500",
      readTime: "6 min read"
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="relative h-[300px] flex flex-col items-center justify-center bg-gradient-to-r from-blue-100 to-purple-100">
        <h1 className="text-6xl font-black text-white mb-4">Our Blog</h1>
        <p className="text-white/80 text-lg font-medium">Fashion trends</p>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h2 className="text-xl font-bold mb-3 hover:text-blue-600 transition-colors cursor-pointer">
                  {post.title}
                </h2>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Tag size={14} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <button className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800 transition-colors">
                  Read More
                  <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gray-50 rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Subscribe to our newsletter for the latest fashion trends, exclusive offers, and insider tips.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
