
const skills = [
  'Flutter','Firebase','Node.js','MongoDB','Java','Python',
  'React','AI/LLM','GitHub','MySQL','Render','Vercel',
  'Unity Engine','Blender','Dart'
]

export default function Skills() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-10 text-center">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill}
              className="glass p-6 rounded-2xl text-center hover:scale-105 transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
