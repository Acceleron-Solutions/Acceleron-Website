import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BLOG_POSTS } from "../data/blogData";
import { Calendar, Clock, ArrowLeft, Tag, Share2, Linkedin, Twitter } from "lucide-react";
import { PageHero } from "../components/ui/PageHero";
import { Reveal } from "../components/ui/Animations";
import { getAssetUrl } from "../lib/assets";

export const Route = createFileRoute("/blog_/$slug")({
  component: BlogDetailPage,
});

function BlogDetailPage() {
  const { slug } = Route.useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      <PageHero
        title={post.title}
        subtitle={post.excerpt}
        breadcrumbs={[
          { label: "Blog", href: "/blog" },
          { label: post.category }
        ]}
        image={post.image}
        ctaText="Back to Blog"
        ctaHref="/blog"
      />

      <section className="container mx-auto px-4 sm:px-6 max-w-4xl relative z-10 py-12 sm:py-16 bg-white text-black border-b border-neutral-200">
        
        {/* Back Link */}
        <Reveal>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-brand transition-colors mb-10"
          >
            <ArrowLeft className="h-4 w-4" /> Back to all articles
          </Link>
        </Reveal>

        {/* Article Header Metadata */}
        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-center justify-between gap-6 pb-8 border-b border-border mb-12">
            {post.author && (
              <div className="flex items-center gap-4">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="h-12 w-12 rounded-full object-cover border-2 border-brand/50"
                />
                <div>
                  <h4 className="text-base font-bold text-foreground">{post.author.name}</h4>
                  {post.author.role && <p className="text-xs text-muted-foreground">{post.author.role}</p>}
                </div>
              </div>
            )}

            <div className="flex items-center gap-6 text-xs text-muted-foreground font-semibold">
              <span>{post.date}</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </Reveal>

        {/* Article Main Image */}
        <Reveal delay={0.2}>
          <div className="relative h-56 sm:h-80 md:h-96 rounded-md overflow-hidden mb-8 sm:mb-12 border border-neutral-200">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </Reveal>

        {/* Article Body Content */}
        <Reveal delay={0.3}>
          <div
            className="prose max-w-none text-black leading-relaxed text-base space-y-6"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </Reveal>

        {/* Tags & Share */}
        <Reveal delay={0.4}>
          <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1">Topics:</span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-muted/40 px-3 py-1 text-xs font-semibold text-muted-foreground border border-border/50"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 py-14 sm:py-20 bg-white text-black">
        <Reveal>
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Related <span className="text-gradient">Insights</span></h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {relatedPosts.map((rel, idx) => (
            <Reveal key={rel.slug} delay={idx * 0.1} className="h-full">
              <Link
                to="/blog/$slug"
                params={{ slug: rel.slug }}
                className="card-link group flex flex-col justify-between rounded-md h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/60 focus-visible:ring-offset-2"
              >
                <div>
                  <div className="relative aspect-[16/10] rounded-md overflow-hidden mb-4 bg-muted">
                    <img
                      src={getAssetUrl(rel.image)}
                      alt={rel.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="text-[10px] uppercase font-bold text-brand-red mb-1.5 tcs-underline-subtle">
                    {rel.category}
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 leading-snug tcs-underline">
                    {rel.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {rel.excerpt}
                  </p>
                </div>
                <div className="pt-3 mt-4 border-t border-border/50 text-xs font-medium text-muted-foreground tcs-underline-subtle">
                  {rel.date}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
