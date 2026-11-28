
const skills = [
  "Photo Editing",
  "Video Editing",
  "Creativity",
  "HTML",
  "CSS",
  "JavaScript",
  "React JS",
  "Teamwork",
  "Sports",
  "Gaming",
  
  
];

export default function Skills() {
  return (
   <main className="home-background page-animation min-h-screen px-6 py-20 text-gray-900 dark:text-white">
      <div className="mx-auto max-w-5xl">

        <h1 className="mb-3 text-4xl font-bold">My Skills</h1>

        <p className="mb-10 text-gray-500 dark:text-gray-400">
          Some of my interests, abilities, and skills.
        </p>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="card-hover rounded-xl border border-gray-200 bg-white p-6 text-center font-semibold dark:border-gray-700 dark:bg-gray-900"
            >
              {skill}
            </div>
          ))}

        </div>

      </div>
    </main>
  );
}
