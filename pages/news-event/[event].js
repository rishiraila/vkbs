import React from 'react';
import Head from 'next/head';
import { BASEPATH } from "@/config";

export default function SinglePage({ event }) {

   console.log("event--->" , event)

  if (!event) return <p>Event not found</p>;

  return (
    <>
      <Head>
        <title>{event.seo?.title || event.title}</title>
        <meta name="description" content={event.seo?.metaDesc || ''} />
        <link rel="stylesheet" href={`https://deepskyblue-gazelle-105215.hostingersite.com/wp-content/uploads/elementor/css/post-${event?.eventId}.css?ver=1750222721`} media="all" />
      </Head>

       
      <div className="section inner-hero-bannerEvents">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="inner-text">
                <h1>Events, Accolades & News</h1>
                <p>Latest updates from VKBS</p>
                <div className="line"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container py-5">
        <h1>{event.title}</h1>
        {event.featuredImage?.node?.sourceUrl && (
          <img
            src={event.featuredImage.node.sourceUrl}
            alt={event.title}
            style={{ maxWidth: '100%', height: 'auto', marginBottom: '20px' }}
          />
        )}
        <div dangerouslySetInnerHTML={{ __html: event.content }} />
      </div>
    </>
  );
}

export async function getStaticPaths() {
  const pageAPI = await fetch(`${BASEPATH}graphql`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `
        query GetEvents {
          events {
            nodes {
              slug
            }
          }
        }
      `,
    }),
  });

  const pageResult = await pageAPI.json();

  const paths = pageResult.data.events.nodes.map((node) => ({
    params: { event: node.slug },
  }));

  return {
    paths,
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }) {
  const resultData = await fetch(`${BASEPATH}graphql`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `
      query NewQuery {
        event(id: "${params.event}", idType: URI) {
          eventId
          title
          date
          content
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

  const json = await resultData.json();

  return {
    props: {
      event: json.data?.event || null,
    },
    revalidate: 10,
  };
}
