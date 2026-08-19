import Link from "next/link"

const page = () => {
  return (

    <div>
      <h1>Welcome to Product Catalog</h1>

      <Link href="/products">View Products</Link>
    </div>
  )
}

export default page
