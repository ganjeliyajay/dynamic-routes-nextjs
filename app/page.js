import Link from "next/link";

const Page = () => {
  return (
    <section className="flex min-h-[calc(100vh-73px)] items-center justify-center px-6">
      <div className="max-w-3xl text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-gray-400">
          Welcome to MyStore
        </p>

        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          Discover Products
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-gray-400">
          Browse our product catalog and find the perfect products for you.
        </p>

        <Link
          href="/products"
          className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-gray-950 transition hover:bg-gray-200"
        >
          View Products
        </Link>
      </div>
    </section>
  );
};

export default Page;