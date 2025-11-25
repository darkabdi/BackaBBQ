import { client } from "@/sanity/lib/client";
import ProductCard, { ProductType } from "./ProductCard";

export const revalidate = 60; // seconds

interface ShopProps {
  type: string;      // Sanity document type
  title: string;     // Section title
  category?: string 
}

export default async function ReusableShop({category, type, title }: ShopProps) {
  // Server-side fetch
  const items: ProductType[] = await client.fetch(
    `*[_type == "${type}" && category == "${category}"]{
      _id,
      name,
      description,
      "img": image.asset->url
    }`
  );

  return (
    <section
      id={type}
      className="px-6 py-20 bg-gradient-to-b from-slate-900 via-red-900 to-amber-600 text-white"
    >
      <h3 className="text-4xl md:text-5xl font-bold text-center mb-5 font-serif tracking-wide">
        {title}
      </h3>
      <div className="w-20 h-1 bg-gray-400 mx-auto mb-8"></div>

      {items.length === 0 ? (
        <p className="text-center text-gray-300">Nothing found in Sanity.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {items.map((item) => (
            <ProductCard key={item._id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}