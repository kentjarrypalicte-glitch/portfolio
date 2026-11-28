
export default function ContactPage() {
  return (
    <main className="home-background page-animation min-h-screen px-6 py-20 text-gray-900 dark:text-white">

      <div className="mx-auto max-w-3xl">

        <h1 className="mb-4 text-4xl font-bold">
          Contact Me
        </h1>

        <p className="mb-10 text-gray-500 dark:text-gray-400">
          Feel free to contact me for questions,
          collaborations, and opportunities.
        </p>

        <div className="space-y-5">

          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
            <h2 className="mb-2 font-bold">Email</h2>
            <p className="text-gray-500 dark:text-gray-400">
              kentjarry14@email.com
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
            <h2 className="mb-2 font-bold">Facebook</h2>
            <p className="text-gray-500 dark:text-gray-400">
              Kent Jarry Palicte
            </p>
          </div>

        </div>

      </div>

    </main>
  );
}
