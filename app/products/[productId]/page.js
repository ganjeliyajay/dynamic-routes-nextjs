import Image from "next/image";
import Link from "next/link";
import products from '@/ProductsData'



export const metadata = {
    title: 'Single Product Data'
}

export const generateStaticParams = async () => {
    // const res = await fetch("https://dummyjson.com/products");
    // const { products } = await res.json();

    // return products.map((product) => ({
    //     productId: product.id.toString(),
    // }));

    return products.map((product) => ({
        productId: product.id.toString(),
    }));

};

const Page = async ({ params }) => {
    const { productId } = await params;


    // const res = await fetch(`https://dummyjson.com/products/${productId}`);
    // const product = await res.json();

    const product = products.find((product) => product.id == productId)
    console.log(product)

    return (
        <div className="min-h-screen bg-gray-100 px-6 py-10">

            <div className="mx-auto max-w-5xl">

                <Link
                    href="/products"
                    className="mb-6 inline-flex items-center rounded-lg bg-gray-900 px-5 py-2.5 font-medium text-white transition hover:bg-gray-700"
                >
                    ← Back to Products
                </Link>


                <div className="overflow-hidden rounded-2xl bg-white shadow-lg">

                    <div className="grid md:grid-cols-2">

                        <div className="flex h-[400px] items-center justify-center bg-gray-50 p-8">
                            <Image
                                width={500}
                                height={500}
                                src={product?.thumbnail || product?.url}
                                alt={product?.title}
                                className="h-full w-full object-contain transition duration-300 hover:scale-105"
                            />
                        </div>

                        <div className="flex flex-col justify-center p-8">

                            <h1 className="text-3xl font-bold text-gray-900">
                                {product.title}
                            </h1>

                            <p className="mt-4 text-3xl font-bold text-blue-600">
                                ${product.price}
                            </p>

                            <p className="mt-5 text-base leading-7 text-gray-600">
                                {product.description}
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Page;