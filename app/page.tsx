import image from "next/image";
import HeroCarousel from "./components/HeroCarousel";
import Navbar from "./components/Navbar";

const products = [
  { name: "Purple Linen Shirt", image: "/products/linen-purple.jpeg", category: "Linen Collection" },
  { name: "Olive Linen Shirt", image: "/products/linen-green.jpeg", category: "Linen Collection" },
  { name: "Polo Check Shirts", image: "/products/checks-polo.jpeg", category: "Check Collection" },
  { name: "Italia Check Shirts", image: "/products/checks-italia.jpeg", category: "Check Collection" },
  { name: "Italia Green Half Sleeve", image: "/products/italia-green.jpeg", category: "Premium Casual" },
  { name: "Italia Blue Half Sleeve", image: "/products/italia-blue.jpeg", category: "Premium Casual" },
];

const whatsappNumber = "919846383143";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      {/* <Navbar/> */}
      <section className="px-6 py-6 flex items-center justify-between border-b">
        <div className="flex items-center gap-3">
  <img
    src="/logo/jf-logo.png"
    alt="JF Clothing Logo"
    width={60}
    height={60}
    className="h-14 w-14 object-contain"
  />

  <div>
      <h1 className="text-2xl font-bold tracking-tight">
        JF Clothing Store
      </h1>

      <p className="text-sm text-neutral-500">
        Andikkode
      </p>
    </div>
  </div>

        <a
          href={`https://wa.me/${whatsappNumber}`}
          className="rounded-full bg-black px-5 py-2 text-sm font-semibold text-white"
        >
          WhatsApp
        </a>
      </section>

      <section className="px-6 py-16 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500">
          New Arrivals
        </p>
        <h2 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
          Premium casual wear for men
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-neutral-600">
          Linen shirts, check shirts and modern everyday styles curated by JF Clothing Store.
        </p>

        <div className="mt-8 flex justify-center gap-3">
          <a
            href="#shop"
            className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white"
          >
            View Collection
          </a>
          <a
            href={`https://wa.me/${whatsappNumber}?text=Hi, I want to know more about JF Clothing products`}
            className="rounded-full border px-6 py-3 text-sm font-semibold"
          >
            Order on WhatsApp
          </a>
        </div>
        <div className="mx-auto mt-10 max-w-5xl">
          <HeroCarousel />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3">
        <div className="bg-neutral-100 p-8 text-center">
          <h3 className="font-semibold">Linen Shirts</h3>
          <p className="mt-2 text-sm text-neutral-600">Soft, breathable and stylish.</p>
        </div>
        <div className="bg-neutral-200 p-8 text-center">
          <h3 className="font-semibold">Check Shirts</h3>
          <p className="mt-2 text-sm text-neutral-600">Classic casual look.</p>
        </div>
        <div className="bg-neutral-100 p-8 text-center">
          <h3 className="font-semibold">Premium Casual</h3>
          <p className="mt-2 text-sm text-neutral-600">Everyday modern outfits.</p>
        </div>
      </section>

      <section id="shop" className="px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">
                Shop
              </p>
              <h2 className="mt-2 text-3xl font-bold">Featured Products</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div key={product.name} className="overflow-hidden rounded-3xl border bg-white">
                <img
                  src={product.image}
                  alt={product.name}
                  width={500}
                  height={500}
                  className="h-80 w-full object-cover"
                />

                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    {product.category}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold">{product.name}</h3>

                  <a
                    href={`https://wa.me/${whatsappNumber}?text=Hi, I am interested in ${product.name}`}
                    className="mt-4 inline-block rounded-full bg-black px-5 py-2 text-sm font-semibold text-white"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-950 px-6 py-14 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold">Visit JF Clothing Store</h2>
          <p className="mt-3 text-neutral-300">
            Andikkode — premium casual wear for men.
          </p>

          <div className="mt-8 flex justify-center gap-3">
            <a
              href={`https://wa.me/${whatsappNumber}`}
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black"
            >
              Contact on WhatsApp
            </a>
            <a
              href="https://instagram.com/"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold"
            >
              Instagram
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}