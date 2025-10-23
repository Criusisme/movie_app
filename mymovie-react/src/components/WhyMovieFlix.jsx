import { motion } from "framer-motion";
import { FaFilm, FaBolt, FaSmile, FaMobileAlt } from "react-icons/fa";

export default function WhyMovieFlix() {
  const features = [
    {
      icon: <FaFilm className="text-red-500 text-4xl mb-4" />,
      title: "Unlimited Movies",
      desc: "Stream thousands of movies and shows anytime, anywhere.",
    },
    {
      icon: <FaBolt className="text-yellow-400 text-4xl mb-4" />,
      title: "Fast Streaming",
      desc: "Enjoy smooth playback with high-speed servers and HD quality.",
    },
    {
      icon: <FaSmile className="text-green-400 text-4xl mb-4" />,
      title: "Personalized Picks",
      desc: "Get recommendations tailored just for your taste.",
    },
    {
      icon: <FaMobileAlt className="text-blue-400 text-4xl mb-4" />,
      title: "Watch Anywhere",
      desc: "Available on your phone, tablet, laptop, and TV.",
    },
  ];

  return (
    <section className="bg-gray-800 rounded-2xl p-10 text-center shadow-xl">
      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-10"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Why Choose <span className="text-red-500">MovieFlix</span>?
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f, i) => (
          <motion.div
            key={i}
            className="bg-gray-900 p-6 rounded-xl shadow-md hover:shadow-red-600/30 transition duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
          >
            {f.icon}
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-400">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
