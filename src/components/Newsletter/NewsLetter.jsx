export default function Newsletter() {
    return (
      <section className="bg-navy text-white py-12 px-4 sm:px-6 lg:px-8  w-full  my-16">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-3xl font-bold font-headings tracking-tight sm:text-4xl">
            Subscribe to our Newsletter
          </h2>
          <p className="mt-4 text-lg leading-6 ">
          Be the first to know about releases and industry news and insights.
          </p>
        </div>
        <form className="mt-8 sm:flex sm:justify-center" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <input
            type="email"
            name="email"
            id="email"
            required
            placeholder="Enter your email"
            className="w-full px-5 py-3 rounded-md border border-gray-300 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:max-w-md"
          />
          <button
            type="submit"
            className="mt-4 sm:mt-0 sm:ml-3 px-6 py-3 bg-primary text-white rounded-md transition"
          >
            Subscribe
          </button>
        </form>
        <p className="mt-4 text-center text-sm ">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </section>
    );
  }
  