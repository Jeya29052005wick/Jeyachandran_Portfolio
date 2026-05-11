
const projects = [
  {
    title: 'AI Integrated EdTech App',
    desc: 'Modern AI-powered EdTech mobile app with Firebase, Razorpay and AI assistant.',
    link: 'https://github.com/Jeya29052005wick/Sirius-Edtech-Flutter-App'
  },
  {
    title: 'Medical RAG Chatbot',
    desc: 'Medical Retrieval-Augmented Generation chatbot using FAISS and Gemini API.',
    link: 'https://github.com/Jeya29052005wick/Medical-RAG-System'
  },
  {
    title: 'Nyaya Mitra',
    desc: 'AI-powered legal assistant with multilingual support and legal information retrieval system.',
    link: 'https://github.com/Jeya29052005wick'
  }
]

export default function Projects() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-10 text-center">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="glass p-8 rounded-3xl hover:-translate-y-2 transition"
            >
              <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
              <p className="text-gray-300 mb-6">{project.desc}</p>

              <a
                href={project.link}
                target="_blank"
                className="bg-white text-black px-4 py-2 rounded-xl"
              >
                View Project
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
