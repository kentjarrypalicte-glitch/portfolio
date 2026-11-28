
export default function About() {
  return (
   <main className="home-background page-animation min-h-screen px-6 py-20 text-gray-900 dark:text-white">

      <div className="mx-auto max-w-5xl">

        <h1 className="mb-10 text-4xl font-bold">About Me</h1>

        <div className="grid items-center gap-10 md:grid-cols-2">

          <div className="flex h-80 items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 dark:border-gray-700 dark:bg-gray-800">
            <img
              src="profile.jpg"
              alt="Kent Jarry Palicte"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-bold">
              Kent Jarry Palicte
            </h2>
            

            <p className="mb-5 leading-8 text-gray-600 dark:text-gray-300">
              Hello! I am Kent Jarry Palicte, a 20-year-old
              student. I enjoy editing, playing sports,
              gaming, and exploring technology, Im also friendly if you want to be make friends.
            </p>

            <div className="space-y-3">
              <p><b>Name:</b> Kent Jarry Palicte</p>
              <p><b>Age:</b> 20 years old</p>
              <p><b>Occupation:</b> Student</p>
              <p><b>Interests:</b> Editing, Sports, Gaming</p>
            </div>
          </div>

        </div>

        <div className="mt-12 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-bold">My Personal Goals</h2>
          <p className="leading-8 text-gray-600 dark:text-gray-300">
            My goal is to finish my studies, become successful, and build a better future for myself and my family. I want to keep learning, work hard, and achieve my dreams. I know it may not be easy, but I will do my best and never give up.
          </p>
        </div>
         
      </div>
    </main>
  );
}
