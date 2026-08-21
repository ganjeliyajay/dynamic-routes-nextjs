import Image from "next/image";
import Link from "next/link";
import Form from "next/form";
import products from "@/ProductsData";
import AddToCart from "@/components/AddToCart";

export const metadata = {
    title: "Products List",
};

export default async function ProductCard({ searchParams }) {
    const { search = "" } = await searchParams;

    const filterProducts =
        products.length > 0
            ? products.filter((product) =>
                product?.title
                    ?.toLowerCase()
                    .includes(search?.toLowerCase())
            )
            : [];

    return (
        <div className="min-h-screen bg-gray-950 px-6 py-12 text-white">
            {/* Header */}
            <div className="mx-auto mb-12 max-w-7xl">
                <div className="text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                        Our Collection
                    </p>

                    <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
                        Product Catalog
                    </h1>

                    <p className="mx-auto mt-4 max-w-xl text-gray-400">
                        Explore our latest products and find something
                        perfect for you.
                    </p>
                </div>

                {/* Search */}
                <Form
                    action="/products"
                    className="mx-auto mt-8 flex max-w-2xl gap-3"
                >
                    <input
                        type="text"
                        name="search"
                        defaultValue={search}
                        placeholder="Search products..."
                        className="w-full rounded-xl border border-gray-800 bg-gray-900 px-5 py-3.5 text-white outline-none transition placeholder:text-gray-500 focus:border-blue-500"
                    />

                    <button
                        type="submit"
                        className="rounded-xl bg-blue-600 px-7 py-3 font-semibold transition hover:bg-blue-700"
                    >
                        Search
                    </button>
                </Form>
            </div>

            {/* Products */}
            {filterProducts.length > 0 ? (
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filterProducts.map((product) => (
                        <div
                            key={product.id}
                            className="group flex flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 transition duration-300 hover:-translate-y-1 hover:border-gray-700 hover:shadow-2xl"
                        >
                            {/* Image */}
                            <Link
                                href={`/products/${product.id}`}
                                className="relative h-64 w-full overflow-hidden bg-gray-800"
                            >
                                <Image
                                    src={product.thumbnail || product?.url}
                                    alt={product.title}
                                    fill
                                    className="object-cover transition duration-500 group-hover:scale-105"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                />
                            </Link>

                            {/* Content */}
                            <div className="flex flex-1 flex-col p-5">
                                <h2 className="line-clamp-1 text-xl font-bold text-white">
                                    {product.title}
                                </h2>

                                <p className="mt-2 text-2xl font-bold text-blue-400">
                                    ₹{product.price}
                                </p>

                                <div className="mt-5">
                                    <AddToCart product={product} />
                                </div>

                                <Link
                                    href={`/products/${product.id}`}
                                    className="mt-3 block w-full rounded-xl border border-gray-700 px-4 py-3 text-center font-semibold text-gray-200 transition hover:bg-gray-800"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="mx-auto max-w-xl py-20 text-center">
                    <h2 className="text-2xl font-bold">
                        No products found
                    </h2>

                    <p className="mt-2 text-gray-400">
                        Try searching with a different product name.
                    </p>

                    <Link
                        href="/products"
                        className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700"
                    >
                        View All Products
                    </Link>
                </div>
            )}
        </div>
    );
}