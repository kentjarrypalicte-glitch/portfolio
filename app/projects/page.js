
const projects = [
  {
    title: "Task Tracker",
    description: "A simple website for organizing and managing tasks.",
    type: "Web Development",
  },
  {
    title: "Personal Portfolio",
    description: "A personal website that presents my background and skills.",
    type: "Web Design",
  },
  {
    title: "Photo Editing",
    description: "Creative photo editing and image manipulation projects.",
    type: "Creative Editing",
  },
];

export default function Projects() {
  return (
    <main className="home-background page-animation min-h-screen px-6 py-20 text-gray-900 dark:text-white">

      <div className="mx-auto max-w-5xl">

        <h1 className="mb-3 text-4xl font-bold">My Projects</h1>

        <p className="mb-10 text-gray-500 dark:text-gray-400">
          Here are some of my projects and creative works.
        </p>

        <div className="grid gap-6 md:grid-cols-2">

          {projects.map((project, index) => (
            <div
              key={index}
              className="card-hover rounded-xl border border-gray-200 bg-white p-7 dark:border-gray-700 dark:bg-gray-900"
            >
              <p className="mb-3 text-sm font-semibold text-blue-600">
                {project.type}
              </p>

              <h2 className="mb-3 text-xl font-bold">
                {project.title}
              </h2>

              <p className="leading-7 text-gray-500 dark:text-gray-400">
                {project.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </main>
  );
}
