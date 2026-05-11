
import { motion } from 'framer-motion'
import Typewriter from 'typewriter-effect'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          Jeyachandran
        </h1>

        <div className="text-xl md:text-3xl text-gray-300 mb-6">
          <Typewriter
            options={{
              autoStart: true,
              loop: true,
            }}
            onInit={(typewriter) => {
              typewriter
                .typeString('Full Stack Developer')
                .pauseFor(1000)
                .deleteAll()
                .typeString('Flutter Developer')
                .pauseFor(1000)
                .deleteAll()
                .typeString('AI Developer')
                .pauseFor(1000)
                .start()
            }}
          />
        </div>

        <p className="max-w-2xl text-gray-400 mx-auto mb-8">
          3rd year Information Technology student at PSNA College of Engineering and Technology passionate about AI, Full Stack Development and Mobile App Development.
        </p>

        <div className="flex gap-4 justify-center">
          <a
            href="https://github.com/Jeya29052005wick"
            target="_blank"
            className="glass px-6 py-3 rounded-xl hover:scale-105 transition"
          >
            GitHub
          </a>

          <a
            href="mailto:jeyachandrans2005@gmail.com"
            className="bg-white text-black px-6 py-3 rounded-xl hover:scale-105 transition"
          >
            Contact
          </a>
        </div>
      </motion.div>
    </section>
  )
}
