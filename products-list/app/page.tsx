import { ProductListing } from "@/components/grid/ProductListing";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold text-zinc-900 sm:text-3xl">Products</h1>
      <ProductListing />
    </main>
  );
}
