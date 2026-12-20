import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CtaBand } from "@/components/CtaBand";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/PageHero";
import { blogPosts, BLOG_PAGE_SIZE, getSafeBlogImageUrl } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import metallic from "@/assets/metallic-epoxy.jpg";
import { mainSeo } from "@/lib/seo-pages";
import { RichText } from "@/components/RichText";

const description = mainSeo["blog"].metaDescription;

export const Route = createFileRoute("/blog/")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>) => ({
    page: search.page === undefined ? undefined : Number(search.page),
  }),
  loaderDeps: ({ search }) => ({ page: search.page }),
  loader: ({ deps }) => {
    const page = deps.page ?? 1;
    const totalPages = Math.max(1, Math.ceil(blogPosts.length / BLOG_PAGE_SIZE));
    if (!Number.isSafeInteger(page) || page < 1 || page > totalPages) throw notFound();
    return { page, totalPages, posts: blogPosts.slice((page - 1) * BLOG_PAGE_SIZE, page * BLOG_PAGE_SIZE) };
  },
  head: ({ loaderData }) => {
    const page = loaderData?.page ?? 1;
    const url = `${SITE_URL}/blog${page > 1 ? `?page=${page}` : ""}`;
    const title = page > 1 ? `Blog - Page ${page} | Ironclad Epoxy` : mainSeo["blog"].metaTitle;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }])),
      }],
    };
  },
  component: BlogPage,
});

function BlogPage() {
  const { page, totalPages, posts } = Route.useLoaderData();
  const [lead, ...rest] = posts;
  const showLead = page === 1 && lead;
  const grid = showLead ? rest : posts;

  return (
    <>
      <Header />
      <main>
        <PageHero
          image={metallic}
          imageWidth={800}
          imageHeight={1200}
          imageAlt="Metallic epoxy floor finish"
          eyebrow="Ironclad Epoxy blog"
          title={mainSeo["blog"].heading}
          description={
            <>
              {mainSeo["blog"].paras.map((para) => (
                <span key={para} className="mt-4 block first:mt-0">
                  <RichText text={para} />
                </span>
              ))}
              {(mainSeo["blog"].bullets ?? []).length > 0 && (
                <ul className="mt-5 space-y-2 border-l-4 border-primary pl-5 text-base">
                  {(mainSeo["blog"].bullets ?? []).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </>
          }
        >
          <div className="mt-8">
            <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }]} />
          </div>
        </PageHero>

        <section className="bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-[1240px] px-5">
            <h2 className="text-4xl sm:text-5xl">Latest articles</h2>
            {posts.length === 0 ? (
              <p className="mt-6 text-lg text-muted-foreground">No articles have been published yet.</p>
            ) : (
              <>
                {showLead && (
                  <Link
                    to="/blog/$slug"
                    params={{ slug: lead.slug }}
                    className="group mt-10 grid overflow-hidden bg-steel text-white lg:grid-cols-[1.2fr_1fr]"
                  >
                    <img
                      src={getSafeBlogImageUrl(lead.imageUrl) ?? metallic}
                      alt={lead.imageAltText || lead.title}
                      loading="lazy"
                      className="aspect-[16/10] h-full w-full object-cover transition-opacity group-hover:opacity-85 lg:aspect-auto"
                    />
                    <div className="flex flex-col justify-center p-8 sm:p-12">
                      <p className="eyebrow eyebrow-light">Newest</p>
                      <h3 className="mt-4 text-4xl text-white group-hover:text-forge sm:text-5xl">{lead.title}</h3>
                      <p className="mt-4 text-lg leading-8 text-white/75">{lead.metaDescription}</p>
                      <span className="mt-6 font-bold text-forge">Read the article →</span>
                    </div>
                  </Link>
                )}

                {grid.length > 0 && (
                  <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                    {grid.map((post) => (
                      <li key={post.slug}>
                        <Link to="/blog/$slug" params={{ slug: post.slug }} className="group block">
                          <img
                            src={getSafeBlogImageUrl(post.imageUrl) ?? metallic}
                            alt={post.imageAltText || post.title}
                            loading="lazy"
                            className="aspect-[3/2] w-full border-b-4 border-primary object-cover"
                          />
                          <h3 className="mt-5 text-3xl group-hover:text-primary">{post.title}</h3>
                          <p className="mt-3 text-base leading-7 text-muted-foreground">{post.metaDescription}</p>
                          <span className="mt-4 inline-block font-bold text-primary">Read the article →</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}

            {totalPages > 1 && (
              <nav aria-label="Blog pagination" className="mt-14 flex flex-wrap items-center gap-4 border-t-2 border-steel pt-6 font-bold">
                {page > 1 && (
                  <Link
                    to="/blog"
                    search={{ page: page === 2 ? undefined : page - 1 }}
                    className="rounded-[3px] border-2 border-steel px-5 py-2.5 text-steel transition-colors hover:bg-steel hover:text-white"
                  >
                    ← Newer
                  </Link>
                )}
                <span aria-current="page" className="text-muted-foreground">
                  Page {page} of {totalPages}
                </span>
                {page < totalPages && (
                  <Link
                    to="/blog"
                    search={{ page: page + 1 }}
                    className="rounded-[3px] border-2 border-steel px-5 py-2.5 text-steel transition-colors hover:bg-steel hover:text-white"
                  >
                    Older →
                  </Link>
                )}
              </nav>
            )}
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
