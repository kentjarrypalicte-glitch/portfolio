
export default function Home() {
  return (
  <main className="home-background page-animation min-h-screen w-full px-6 py-24 text-gray-900 dark:text-white">
      <div className="mx-auto max-w-5xl">

        <p className="mb-4 font-semibold tracking-widest text-blue-600">
          WELCOME TO MY PORTFOLIO
        </p>

        <h1 className="mb-5 text-4xl font-bold md:text-6xl">
          Hi, I'm Kent Jarry Palicte.
        </h1>

        <h2 className="mb-6 text-2xl font-medium text-gray-500 dark:text-gray-400">
          Student | Creative Editor
        </h2>

        <p className="mb-8 max-w-2xl leading-8 text-gray-600 dark:text-gray-300">
          I am a student who enjoys editing, playing sports,
          gaming, and exploring technology. I love learning
          new things and improving my creativity and skills.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="/projects"
            className="rounded-lg bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"
          >
            View My Projects
          </a>

          <a
            href="/about"
            className="rounded-lg border border-gray-400 px-6 py-3 transition hover:bg-gray-200 dark:hover:bg-gray-800"
          >
            About Me
          </a>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-5 md:grid-cols-3">

          <div className="rounded-xl bg-gradient-to-br from-blue-200 to-purple-300 p-6 text-gray-900 shadow-md dark:from-blue-900 dark:to-purple-800 dark:text-white">
            <h3 className="mb-2 font-bold">Creative Editing</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Interested in photo and video editing.
            </p>
          </div>

          <div className="rounded-xl bg-gradient-to-br from-purple-200 to-pink-300 p-6 text-gray-900 shadow-md dark:from-purple-900 dark:to-pink-800 dark:text-white">
            <h3 className="mb-2 font-bold">Sports & Gaming</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enjoys playing sports and different games.
            </p>
          </div>

          <div className="rounded-xl bg-gradient-to-br from-pink-200 to-cyan-200 p-6 text-gray-900 shadow-md dark:from-pink-900 dark:to-cyan-900 dark:text-white">
            <h3 className="mb-2 font-bold">Technology</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Always interested in learning new technology.
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}
