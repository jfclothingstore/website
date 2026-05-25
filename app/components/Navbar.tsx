import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <Image
            src="/logo/jf-logo.png"
            alt="JF Clothing"
            width={50}
            height={50}
            className="object-contain"
          />

          <div>
            <h1 className="text-lg font-bold">JF Clothing</h1>
            <p className="text-xs text-neutral-500">Andikkode</p>
          </div>
        </div>

        <nav className="hidden gap-8 md:flex">
          <a href="#" className="text-sm font-medium hover:text-neutral-500">
            Home
          </a>

          <a href="#shop" className="text-sm font-medium hover:text-neutral-500">
            Collection
          </a>

          <a href="#" className="text-sm font-medium hover:text-neutral-500">
            Contact
          </a>

          <a
            href="https://instagram.com/"
            className="text-sm font-medium hover:text-neutral-500"
          >
            Instagram
          </a>
        </nav>
      </div>
    </header>
  );
}