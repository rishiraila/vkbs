import React from 'react';
import Head from 'next/head';
import { BASEPATH } from "@/config";

export default function SinglePage({ blog }) {
  if (!blog) return <p>Blog not found</p>;

  return (
    <>
      <Head>
        <title>{blog.seo?.title || blog.title}</title>
        <meta name="description" content={blog.seo?.metaDesc || ''} />
        <link
          rel="stylesheet"
          href={`https://deepskyblue-gazelle-105215.hostingersite.com/wp-content/uploads/elementor/css/post-${blog.blogId}.css?ver=1750222721`}
          media="all"
        />
      </Head>

      <div className="section inner-hero-bannerBlog">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="inner-text">
                <h1>Knowledge Centre</h1>
                <p>Welcome to our Experts Blog! Our experts cover it all</p>
                <div className="line"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">
        <h1>{blog.title}</h1>
        {blog.featuredImage?.node?.guid && (
          <img
            src={blog.featuredImage.node.guid}
            alt={blog.title}
            style={{ maxWidth: '100%', height: 'auto', marginBottom: '20px' }}
          />
        )}
        <div dangerouslySetInnerHTML={{ __html: blog.content }} />
      </div>
    </>
  );
}

// ✅ FIXED: Fetch blog slugs, not events
export async function getStaticPaths() {
  const res = await fetch(`${BASEPATH}graphql`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `
        query GetBlogs {
          blogs {
            nodes {
              slug
            }
          }
        }
      `,
    }),
  });

  const data = await res.json();

  const paths = data?.data?.blogs?.nodes?.map((node) => ({
    params: { blogslug: node.slug },
  })) || [];

  return {
    paths,
    fallback: "blocking", // safe fallback
  };
}

// ✅ FIXED: Blog data with SLUG idType
export async function getStaticProps({ params }) {
  const res = await fetch(`${BASEPATH}graphql`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `
        query GetBlogBySlug {
          blog(id: "${params.blogslug}", idType: URI) {
            blogId
            title
            date
            content
            excerpt
            seo {
              title
              metaDesc
            }
            featuredImage {
              node {
                guid
              }
            }
          }
        }
      `,
    }),
  });

  const json = await res.json();
  const blog = json?.data?.blog;

  if (!blog) {
    console.warn(`❌ Blog not found for slug: ${params.blogslug}`);
    return {
      notFound: true,
    };
  }

  return {
    props: {
      blog,
    },
    revalidate: 10,
  };
}
