
export default function Contact() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto glass rounded-3xl p-10 text-center">
        <h2 className="text-4xl font-bold mb-6">Contact</h2>

        <p className="text-gray-300 mb-3">
          Email: jeyachandrans2005@gmail.com
        </p>

        <p className="text-gray-300 mb-6">
          Mobile: 6380885191
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="https://github.com/Jeya29052005wick"
            target="_blank"
            className="bg-white text-black px-5 py-3 rounded-xl"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/jeyachandran-s-9a7159296"
            target="_blank"
            className="glass px-5 py-3 rounded-xl"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
