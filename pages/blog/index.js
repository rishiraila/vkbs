import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { BASEPATH } from '@/config';

export default function NewsEventIndex({ blogs = [] }) {
  const firstBlog = blogs?.[0];
  const nextBlogs = blogs?.slice(1, 5); // Next 4 blogs
  
  console.log("blogs" , blogs)
  return (
    <>
      <Head>
        <title>Blog</title>
        <meta name="description" content="Latest updates from VKBS Blog" />
      </Head>

      <div className="section inner-hero-bannerBlog">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="inner-text">
                <h1>Knowledge centre</h1>
                <p>Welcome to our Experts Blog! Our experts cover it all</p>
                <div className="line"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section-news news-event-section">
        <div className="container">
          
          <div className="space5"></div>
          <div className="row">

            {/* First Large Blog */}
            {firstBlog && (
              <div className="col-lg-6">
                <div className="inner-event">
                  <img
                    src={firstBlog?.featuredImage?.node?.guid || '/images/default.png'}
                    alt={firstBlog.title}
                  />
                  <div className="space2"></div>
                  <span>{firstBlog.date}</span>
                  <h5>{firstBlog.title}</h5>
                  <p dangerouslySetInnerHTML={{ __html: firstBlog.excerpt }} />
                  <Link href={`/blog/${firstBlog.slug}`} className="mt-2 btn btn-primary btn-job-carrer">
                    Read More
                  </Link>
                </div>
              </div>
            )}

            {/* Next 4 Smaller Blogs */}
            <div className="col-lg-6">
              <div className="row">
                {nextBlogs.map((blog, index) => (
                  <div className="col-md-6 my-4" key={blog.blogId || index}>
                    <div className="inner-event-right">
                      <img
                        src={blog?.featuredImage?.node?.guid || '/images/default.png'}
                        className="innerEventRight"
                        alt={blog.title}
                      />
                      <div className="space2"></div>
                      <span>{blog.date}</span>
                      <h5>{blog.title}</h5>
                      <p dangerouslySetInnerHTML={{ __html: blog.excerpt }} />
                      <Link href={`/blog/${blog.slug}`} className="mt-2 btn btn-primary btn-job-carrer">
                        Read More
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

// Server-side data fetching
export async function getServerSideProps() {
  try {
    const res = await fetch(`${BASEPATH}graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: `
          query GetBlogs {
            blogs {
              nodes {
                blogId
                content
                excerpt
                slug
                title
                date
                featuredImage {
                  node {
                    guid
                  }
                }
              }
            }
          }
        `,
      }),
    });

    const json = await res.json();

    return {
      props: {
        blogs: json?.data?.blogs?.nodes || [],
      },
    };
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return {
      props: {
        blogs: [],
      },
    };
  }
}
