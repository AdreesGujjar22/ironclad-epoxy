import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CtaBand } from "@/components/CtaBand";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { blogPosts, getSafeBlogImageUrl, sanitizeBlogHtml } from "@/lib/blog";
import { site, SITE_URL } from "@/lib/site";
import metallic from "@/assets/metallic-epoxy.jpg";

export const Route = createFileRoute("/blog/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const index = blogPosts.findIndex((post) => post.slug === params.slug);
    if (index === -1) throw notFound();
    return { post: blogPosts[index], previous: blogPosts[index - 1], next: blogPosts[index + 1] };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Article Not Found | Ironclad Epoxy" }, { name: "robots", content: "noindex" }] };
    const { post } = loaderData;
    const title = `${post.metaTitle || post.title} | Ironclad Epoxy`;
    const imageUrl = getSafeBlogImageUrl(post.imageUrl) ?? metallic;
    const url = `${SITE_URL}/blog/${post.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: post.metaDescription },
        { property: "og:title", content: title },
        { property: "og:description", content: post.metaDescription },
        { property: "og:image", content: imageUrl.startsWith("https://") ? imageUrl : `${SITE_URL}${imageUrl}` },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: post.metaDescription },
        { name: "twitter:image", content: imageUrl.startsWith("https://") ? imageUrl : `${SITE_URL}${imageUrl}` },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Blogs", href: "/blog" }, { label: post.title, href: `/blog/${post.slug}` }])) },
        { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.metaDescription, image: imageUrl, url, publisher: { "@type": "Organization", name: site.name, url: SITE_URL } }) },
      ],
    };
  },
  notFoundComponent: () => (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="text-5xl">Article not found</h1>
        <Link to="/blog" className="chamfer mt-8 inline-block bg-primary px-8 py-4 font-bold text-white">
          View the blog →
        </Link>
      </main>
      <Footer />
    </>
  ),
  component: BlogPostPage,
});

const prose =
  "blog-content text-lg leading-8 text-foreground/85 [&_h2]:mt-12 [&_h2]:border-t-2 [&_h2]:border-steel [&_h2]:pt-5 [&_h2]:text-4xl [&_h3]:mt-8 [&_h3]:text-2xl [&_p]:mt-5 [&_ul]:mt-5 [&_ul]:space-y-2 [&_ul]:pl-0 [&_ul>li]:relative [&_ul>li]:pl-7 [&_ul>li]:before:absolute [&_ul>li]:before:left-0 [&_ul>li]:before:top-[0.8em] [&_ul>li]:before:h-[3px] [&_ul>li]:before:w-4 [&_ul>li]:before:bg-primary [&_ol]:mt-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_strong]:text-foreground [&_blockquote]:mt-6 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:bg-surface [&_blockquote]:p-5 [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a:hover]:text-[#a53509]";

function BlogPostPage() {
  const { post, previous, next } = Route.useLoaderData();
  return (
    <>
      <Header />
      <main>
        <section className="bg-steel text-white">
          <div className="mx-auto max-w-[1000px] px-5 py-12 sm:py-16">
            <Breadcrumbs
              tone="dark"
              crumbs={[{ label: "Home", href: "/" }, { label: "Blogs", href: "/blog" }, { label: post.title }]}
            />
            <p className="eyebrow eyebrow-light mt-8">Ironclad Epoxy blog</p>
            <h1 className="mt-4 text-[2.5rem] text-white sm:text-6xl">{post.title}</h1>
          </div>
        </section>

        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_340px]">
          <article>
            <img
              src={getSafeBlogImageUrl(post.imageUrl) ?? metallic}
              alt={post.imageAltText || post.title}
              fetchPriority="high"
              className="aspect-[16/9] w-full border-b-4 border-primary object-cover"
            />
            <div className={`${prose} mt-10 max-w-[44rem]`} dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(post.contentHtml) }} />

            {(previous || next) && (
              <nav aria-label="Article navigation" className="mt-14 grid gap-px bg-border sm:grid-cols-2">
                {previous ? (
                  <Link to="/blog/$slug" params={{ slug: previous.slug }} className="group bg-surface p-6 transition-colors hover:bg-white">
                    <span className="block text-sm font-bold text-primary">← Previous article</span>
                    <span className="mt-2 block font-display text-2xl font-extrabold leading-tight group-hover:text-primary">{previous.title}</span>
                  </Link>
                ) : (
                  <span className="hidden bg-surface sm:block" />
                )}
                {next && (
                  <Link to="/blog/$slug" params={{ slug: next.slug }} className="group bg-surface p-6 transition-colors hover:bg-white sm:text-right">
                    <span className="block text-sm font-bold text-primary">Next article →</span>
                    <span className="mt-2 block font-display text-2xl font-extrabold leading-tight group-hover:text-primary">{next.title}</span>
                  </Link>
                )}
              </nav>
            )}
          </article>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="plate-dark p-7 text-white">
              <h2 className="text-3xl text-white">Thinking about an epoxy floor?</h2>
              <p className="mt-3 leading-7 text-white/75">We measure the slab, tell you what will hold and put the price in writing.</p>
              <Link to="/contact" className="chamfer mt-6 block bg-primary px-6 py-4 text-center font-bold text-white transition-colors hover:bg-[#a53509]">
                Book a free estimate
              </Link>
              <a href={site.phoneHref} className="mt-4 block text-center text-xl font-bold text-white hover:text-forge">
                {site.phone}
              </a>
            </div>
            <Link to="/blog" className="mt-6 inline-block font-bold text-primary underline decoration-2 underline-offset-4">
              ← All articles
            </Link>
          </aside>
        </div>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
