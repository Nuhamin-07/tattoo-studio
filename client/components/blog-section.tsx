import Image from "next/image";
import Link from "next/link";
import { FileText, Folder } from "lucide-react";

// PLACEHOLDER posts. Replace the titles, dates, excerpts, images, and links with real articles.
const posts = [
  {
    date: "Date placeholder",
    title: "Choosing the right placement for your tattoo",
    excerpt: "How placement affects healing, visibility, and how a design flows with your body.",
    image: "/images/gallery/gallery-one.jpg",
    category: "Article",
    tags: ["Tattoo Ideas", "Placement"],
  },
  {
    date: "Date placeholder",
    title: "How to care for a new tattoo",
    excerpt: "Simple daily steps to keep your new piece clean, moisturised, and looking sharp as it heals.",
    image: "/images/gallery/gallery-two.jpg",
    category: "Aftercare",
    tags: ["Aftercare", "Healing"],
  },
  {
    date: "Date placeholder",
    title: "Fine line or traditional: which style fits you?",
    excerpt: "A quick guide to the two styles, how they age, and what to ask your artist before you book.",
    image: "/images/gallery/gallery-three.jpg",
    category: "Article",
    tags: ["Tattoo Styles", "Guide"],
  },
  {
    date: "Date placeholder",
    title: "Behind the ink: how a custom design is made",
    excerpt: "From the first sketch to the final stencil, here is how we shape a piece around one person.",
    image: "/images/gallery/gallery-four.jpg",
    category: "Video",
    tags: ["Process", "Custom Work"],
  },
];

export default function BlogSection() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-center gap-6">
          <h2 className="shrink-0 text-3xl font-bold uppercase tracking-[0.12em] text-gray-950 sm:text-5xl">
            Blog
          </h2>
          <span aria-hidden="true" className="h-px flex-1 bg-[#c6a567]/70" />
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {posts.map((post) => (
            <article key={post.title} className="group flex flex-col">
              <div className="relative aspect-[5/3] overflow-hidden">
                <Image
                  src={post.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <p className="mt-6 text-sm font-medium uppercase tracking-[0.15em] text-gray-500">
                {post.date}
              </p>
              <h3 className="mt-3 text-2xl font-bold uppercase leading-[1.15] tracking-[0.02em] text-gray-950 sm:text-[1.7rem]">
                {post.title}
              </h3>
              <p className="mt-4 text-lg leading-8 text-gray-700">{post.excerpt}</p>

              <Link
                href="#"
                className="mt-8 inline-flex w-fit bg-[#222222] px-8 py-4 text-base font-semibold uppercase tracking-[0.1em] text-white transition-colors duration-300 hover:bg-[#c6a567] hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a567] focus-visible:ring-offset-2"
              >
                Read more
              </Link>

              <div className="mt-8 border-t border-[#c6a567]/70 pt-6 text-sm font-medium uppercase tracking-[0.12em] text-gray-500">
                <p className="flex items-center gap-3">
                  <FileText className="h-5 w-5 shrink-0" aria-hidden="true" />
                  {post.category}
                </p>
                <p className="mt-4 flex items-center gap-3">
                  <Folder className="h-5 w-5 shrink-0" aria-hidden="true" />
                  {post.tags.join(", ")}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
