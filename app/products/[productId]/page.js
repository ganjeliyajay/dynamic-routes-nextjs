import Image from "next/image";
import Link from "next/link";
import products from "@/ProductsData";
import AddToCart from "@/components/AddToCart";

export const metadata = {
    title: "Product Details",
};

export const generateStaticParams = async () => {
    return products.map((product) => ({
        productId: product.id.toString(),
    }));
};

const Page = async ({ params }) => {
    const { productId } = await params;

    const product = products.find(
        (product) => product.id == productId
    );

    if (!product) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-950 text-white">
                <div className="text-center">
                    <h1 className="text-3xl font-bold">
                        Product Not Found
                    </h1>

                    <Link
                        href="/products"
                        className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold"
                    >
                        Back to Products
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-950 px-6 py-12 text-white">
            <div className="mx-auto max-w-6xl">

                {/* Back */}
                <Link
                    href="/products"
                    className="mb-8 inline-flex items-center gap-2 rounded-xl border border-gray-800 px-5 py-2.5 text-gray-300 transition hover:bg-gray-900 hover:text-white"
                >
                    ← Back to Products
                </Link>

                {/* Product */}
                <div className="overflow-hidden rounded-3xl border border-gray-800 bg-gray-900">
                    <div className="grid md:grid-cols-2">

                        {/* Image */}
                        <div className="flex min-h-[450px] items-center justify-center bg-gray-800 p-10">
                            <Image
                                width={600}
                                height={600}
                                src={product.thumbnail || product.url}
                                alt={product.title}
                                className="h-full max-h-[450px] w-full object-contain transition duration-500 hover:scale-105"
                            />
                        </div>

                        {/* Details */}
                        <div className="flex flex-col justify-center p-8 sm:p-12">
                            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
                                Product Details
                            </p>

                            <h1 className="mt-3 text-4xl font-bold">
                                {product.title}
                            </h1>

                            <p className="mt-5 text-3xl font-bold text-blue-400">
                                ₹{product.price}
                            </p>

                            <div className="my-7 h-px bg-gray-800" />

                            <p className="leading-8 text-gray-400">
                                {product.description}
                            </p>

                            {/* Add To Cart */}
                            <div className="mt-8">
                                <AddToCart product={product} />
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Page;