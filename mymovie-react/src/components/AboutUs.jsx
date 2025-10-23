import { motion } from "framer-motion";

export default function AboutUs({ teamMembers }) {
  return (
    <div className="my-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {teamMembers.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-gray-800 rounded-2xl p-6 text-center"
          >
            <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4">
              <img 
                src={member.image} 
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-bold mb-1">{member.name}</h3>
            <p className="text-red-400 mb-3">{member.role}</p>
            <p className="text-gray-400">{member.bio}</p>
          </motion.div>
        ))}
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        viewport={{ once: true }}
        className="mt-12 bg-gradient-to-r from-red-600 to-purple-600 rounded-2xl p-8 text-center"
      >
        <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
        <p className="text-white max-w-3xl mx-auto">
          At MovieFlix, we believe in the power of storytelling. Our mission is to bring the magic of cinema 
          to everyone, everywhere. We carefully select each movie in our collection to ensure quality 
          entertainment for all tastes.
        </p>
      </motion.div>
    </div>
  );
}