import React, { useEffect } from 'react'
import Head from 'next/head'
import { BASEPATH } from "@/config";

export default function CareersIndex({ carrersData }) {
  const JobData = carrersData.nodes;

  useEffect(() => {
    // Only load the script if it hasn't been loaded already
    if (!window.khConfig) {
      const scriptConfig = document.createElement('script');
      scriptConfig.innerHTML = `
        window.khConfig = { 
          identifier: '338bfc0a-11b8-4eaa-a41d-4cd338eb52d4', 
          domain: 'https://vkbs.keka.com/careers/', 
          targetContainer: '#khembedjobs'
        };
      `;
      document.body.appendChild(scriptConfig);

      const jobScript = document.createElement('script');
      jobScript.src = 'https://vkbs.keka.com/careers/api/embedjobs/js/338bfc0a-11b8-4eaa-a41d-4cd338eb52d4';
      jobScript.defer = true;
      document.body.appendChild(jobScript);
    }

    return () => {
      // No need to clean up as we want the script to persist
    };
  }, []);

  return (
    <>
      <Head>
        <title>MEP Job - Explore VKBS Career Opportunity for Growth</title>
        <meta name="description" content="Exciting MEP job opportunities at VKBS. Join our team & advance your career in innovative engineering, project management, & sustainable solutions" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className='section inner-hero-bannerCareer'>
        <div className='container'>
          <div className='row'>
            <div className='col-lg-8'>
              <div className='inner-text'>
                <h1>Careers</h1>
                <p>Be a part of our story</p>
                <div className='line'></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='section-two count-design'>
        <div className='container'>
          <div className='row'>
            <div className='col-lg-6'>
              <div className='timeline-sub-heading'>
                <h2>Join the MEP <br />Revolution</h2>
              </div>
            </div>
            <div className='col-lg-6'>
              <div className='timeline-paragrap'>
                <p className='justify'>Explore exciting career opportunities at VKBS, from engineering and project management to sales and operations and be part of a dynamic team driving innovation in MEP engineering and consulting. Find your niche, grow your skills, unleash your potential & expand your horizons, in a supportive and collaborative environment.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='section two-right'>
        <div className='container'>
          <div className='row d-flex justify-content-center align-items-center'>
            <div className='col-lg-6 mt-3'>
              <img src='/images/careers.png' className='bg-exp-data' alt='' />
            </div>
            <div className='col-lg-6 mt-3'>
              <div className='inner-two'>
                <h3>Disrupt, Innovate & Grow</h3>
                <p className='justify'>Join VKBS and become part of a dynamic team dedicated to excellence, innovation, and sustainability. Here's your opportunity to engage in transformative MEP engineering projects that redefine infrastructure and construction. From eco-friendly buildings to state-of-the-art technologies, your work will leave a lasting impact on communities and industries across the globe.<br /><br />
                  Collaborate with skilled professionals who share a passion for making a difference in the MEP engineering landscape. Enjoy a vibrant work culture filled with challenging projects and abundant opportunities for personal and professional growth. Together, let's disrupt the status quo, innovate solutions, and drive the future of our industry forward!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

       <div className='section'>
        <div className='container'>
          <div className='open-positions-container'>
            <h4>Open Positions</h4>
            <div className='space5'></div>
            <div id='khembedjobs' className='keka-job-listings'></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .keka-job-listings {
          min-height: 500px;
        }
        .job-slider {
          padding-bottom: 50px;
        }
        .open-positions-container {
          width: 100%;
          overflow: hidden;
          position: relative;
        }
        .open-positions-container::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: #e0e0e0;
          width: 100vw;
          margin-left: calc(-50vw + 50%);
        }
      `}</style>
    </>
  );
}

export async function getServerSideProps() {
  try {
    const response = await fetch(`${BASEPATH}graphql`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `
        query NewQuery {
          careers(first: 100) {
            nodes {
              slug
              uri
              title
              excerpt
              industryData {
                location
                mep
                year
              }
            }
          }
        }
        `,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    return {
      props: {
        carrersData: data.data.careers,
      },
    };
  } catch (error) {
    console.error('Error fetching data:', error);
    return {
      props: {
        carrersData: { nodes: [] },
        error: 'Error fetching data',
      },
    };
  }
}