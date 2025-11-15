import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import { BASEPATH } from '@/config';

export default function NewsEventIndex({  events = [], news = [], accolades = [] }) {
  const firstEvent = events?.[0];
  const nextEvents = events?.slice(1, 5); // Next 4


  return (
    <>
      <Head>
        <title>Events, Accolades & News | VKBS</title>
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

 
      <div className='section-news news-event-section'>
        <div className='container'>
          <h2 className='innerTwoH3'>Events</h2>
          <div className='space5'></div>
          <div className='row'>

            {firstEvent && (
              <div className='col-lg-6'>
                <div className='inner-event'>
                  <img src={firstEvent?.featuredImage?.node?.guid || ''}  />
                  <div className='space2'></div>
                  <span>{firstEvent.date}</span>
                  <h5>{firstEvent.title}</h5>
                  <p dangerouslySetInnerHTML={{ __html: firstEvent.excerpt }} />
                  <Link href={`/news-event/${firstEvent.slug}`} className="mt-2 btn btn-primary btn-job-carrer">Read More</Link>
                </div>
              </div>
            )}

            <div className='col-lg-6'>
              <div className='row'>
                {nextEvents.map((event, index) => (
                  <div className='col-md-6 my-4' key={event.eventId || index}>
                    <div className='inner-event-right'>
                      <img src={event?.featuredImage?.node?.guid || ''} className='innerEventRight' />
                      <div className='space2'></div>
                      <span>{event.date}</span>
                      <h5>{event.title}</h5>
                      <p dangerouslySetInnerHTML={{ __html: event.excerpt }} />
                      <Link href={`/news-event/${event.slug}`} className="mt-2 btn btn-primary btn-job-carrer">Read More</Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>





      {/* Accolades Slider */}
      <div className="section accolades-slider">
        <div className="container">
          <div className="inner-accolades-slider">
            <h4 className="mb-4">Accolades</h4>
            <div className="space5"></div>
            <Splide
              options={{
                perPage: 4,
                breakpoints: {
                  991: { perPage: 3 },
                  767: { perPage: 2 },
                  640: { perPage: 1 },
                },
                rewind: true,
                autoplay: true,
                interval: 6000,
              }}
              aria-label="Accolades Slider"
            >
              {accolades.map((img, idx) => (
                <SplideSlide key={idx}>
                  <div className="item-accolades d-flex justify-content-center">
                    <img src={`${img?.featuredImage?.node?.guid}`} className="pt-3" alt={`Accolade ${idx + 1}`} />
                  </div>
                </SplideSlide>
              ))}
            </Splide>
          </div>
        </div>
      </div>

      {/* News Section */}
      <div className="section news-list">
        <div className="container">
          <h3 className="innerTwoH3">News</h3>
          <div className="row">
            {news?.map((news, idx) => (
              <div className="col-lg-6" key={idx}>
                <div className="news">
                  <ul>
                    <li>
                      <div className="inner-img d-flex">
                        <img src="/images/news.png" alt="News" />
                        <span style={{ fontWeight: '700', fontSize: '16px', lineHeight: '18.75px',}}>
                          {news?.title}
                        </span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}





export async function getServerSideProps() {
  try {
    const res = await fetch(`${BASEPATH}graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: `
          query GetAllData {
            events {
              nodes {
                eventId
                excerpt
                slug
                date
                title
                featuredImage {
                  node {
                    guid
                  }
                }
              }
            }
            news {
              nodes {
                title
              }
            }
            accolades {
              nodes {
                title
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
        events: json?.data?.events?.nodes || [],
        news: json?.data?.news?.nodes || [],
        accolades: json?.data?.accolades?.nodes || [],
      },
    };

  } catch (error) {
    console.error('Error fetching data:', error);
    return {
      props: {
        events: [],
        news: [],
        accolades: [],
      },
    };
  }
}
