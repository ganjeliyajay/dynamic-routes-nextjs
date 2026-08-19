import Image from "next/image";
import Link from "next/link";
import Form from 'next/form'
import products from '@/ProductsData'

export const metadata = {
    title: 'Products Lists'
}

export default async function ProductCard({ searchParams }) {

    const { search = "" } = await searchParams

    // const res = await fetch("https://dummyjson.com/products");
    // const { products } = await res.json()

    const filterProducts = products.length > 0 && products.filter((product) => product?.title?.toLowerCase().includes(search?.toLowerCase()))


    return (
        <div className="min-h-screen bg-gray-100 px-6 py-10">

            <div className="mx-auto mb-10 max-w-7xl">
                <h1 className="text-center text-4xl font-bold text-gray-900">
                    Product Catalog
                </h1>

                <p className="mt-2 text-center text-gray-500">
                    Explore our latest products
                </p>
                <Form
                    action="/products"
                    className="mx-auto mt-6 flex max-w-xl gap-3">
                    <input
                        type="text"
                        name="search"
                        defaultValue={search}
                        placeholder="Search product..."
                        className="w-full text-black rounded-lg border border-gray-300 px-4 py-3"
                    />
                    <button className="bg-blue-200 px-5 rounded " type="submit">Find</button>
                </Form>
            </div>

            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                {filterProducts.map((product) => (
                    <div
                        key={product.id}
                        className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >

                        <div className="relative h-60 w-full bg-gray-50">
                            <Image
                                src={product.thumbnail || product?.url}
                                alt={product.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            />
                        </div>

                        <div className="flex flex-1 flex-col p-5">

                            <h2 className="line-clamp-1 text-xl font-bold text-gray-800">
                                {product.title}
                            </h2>

                            <p className="mt-2 text-2xl font-bold text-blue-600">
                                ${product.price}
                            </p>

                            <Link
                                href={`/products/${product.id}`}
                                className="mt-auto block w-full rounded-lg bg-blue-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
                            >
                                View Details
                            </Link>

                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
}