import React from 'react'
import EnquiryForm from '@/components/EnquiryForm'
import Link from 'next/link'
import Head from 'next/head'
import { BASEPATH } from "@/config";

import { useState, useEffect } from 'react';


export default function ContactUs({ LocationData }) {

  console.log("LocationData", LocationData)

 
  const [activeTab, setActiveTab] = useState(0);

  const handleTabClick = (index) => {
    setActiveTab(index);
  };



  return (
    <>
      <Head>
        
        {
          LocationData.map((item , index)=>(
            <>
            <link rel="stylesheet" href={`https://deepskyblue-gazelle-105215.hostingersite.com/wp-content/uploads/elementor/css/post-${item.ourlocationId}.css`} media="all" />
            </>
          ))
        }
      </Head>

      {/* Hero banner design */}
      <div className='section inner-hero-bannerContactUs'>
        <div className='container'>
          <div className='row'>
            <div className='col-lg-8'>
              <div className='inner-text'>
                <h1>Contact Us</h1>
                <p> Let us know how we can help you with your existing or future projects</p>
                <div className='line'></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* count design */}
      <div className='section-two count-design'>
        <div className='container'>
          <div className='row'>
            <div className='col-lg-6'>
              <div className='timeline-sub-heading'>
                <h2>A Legacy of <br/>Partnerships</h2>
              </div>
            </div>
            <div className='col-lg-6'>
              <div className='timeline-paragrap'>
                <p>With over 20 years of sustained partnerships and collaborations with more than 300 clients, VK Building Services Pvt. Ltd. embodies a customer-first ethos built on unwavering integrity and transparency. These strong relationships are a testament to our commitment to driving progress and delivering exceptional value in every project we undertake.</p>
              </div>
              {/* <div>
                <img src='/images/oracle.png' style={{width:"25%"}}/>
                <img src='/images/Philips.png' style={{width:"25%"}} />
                <img src='/images/cognizant.png' style={{width:"25%", marginRight:"15px"}} />
                <img src='/images/bamdigitalagency.jpg' style={{width:"10%"}} />
              </div> */}
            </div>
          </div>
        </div>
      </div>
            <div className='space5'></div>
            <div className='space5'></div>
      <div className='location'>
        <div className='container' id='tabs'>
          <h3 className='innerTwoH3' style={{fontSize:"50px", fontWeight:"700"}}>Branches</h3>
          <div className='space5'></div>
          <div className='row'>
            <div className="horizontal-tabs" id='tabs'>
              <div className='tab-bg'>
              <div className="tab-buttons">
                {
                  LocationData.map((tab, index) => (
                    <button key={index} className={index === activeTab ? 'active' : ''}
                      onClick={() => handleTabClick(index)}> {tab.title}</button>))
                }
                </div>
              </div>
              {/* <div className="tab-content tab-css" dangerouslySetInnerHTML={{ __html: LocationData[activeTab].content}}></div> */}
              <div className="tab-content tab-css">
                 <div className='conatiner'>
                  <div className='row'>
                    <div className='col-lg-4 added'>
                     <div className='inner-data-active' dangerouslySetInnerHTML={{ __html: LocationData[activeTab].content}} ></div>
                    </div>
                    {/* {LocationData[activeTab].title === 'Mumbai' ? (
                      <>
                        <div className='col-lg-4 mb-2'>
                          <img src='https://deepskyblue-gazelle-105215.hostingersite.com/wp-content/uploads/2024/03/cont-1.png'/>
                        </div>
                        <div className='col-lg-4'>
                          <img src='https://deepskyblue-gazelle-105215.hostingersite.com/wp-content/uploads/2024/03/cont-3.png'/>
                        </div>
                      </>
                      ) : (<></>) } */}

                      {/* {LocationData[activeTab].title === 'Hyderabad' ? (
                        <>
                          <div className='col-lg-4 mb-2'>
                            <img src='https://deepskyblue-gazelle-105215.hostingersite.com/wp-content/uploads/2024/03/cont-1.png'/>
                          </div>
                          <div className='col-lg-4'>
                            <img src='https://deepskyblue-gazelle-105215.hostingersite.com/wp-content/uploads/2024/03/cont-3.png'/>
                          </div>
                        </>
                        ) : (<></>) 
                      } */}

                      {/* {LocationData[activeTab].title === 'Bengaluru' ? (
                        <>
                          <div className='col-lg-4 mb-2'>
                            <img src='https://deepskyblue-gazelle-105215.hostingersite.com/wp-content/uploads/2024/03/cont-1.png'/>
                          </div>
                          <div className='col-lg-4'>
                            <img src='https://deepskyblue-gazelle-105215.hostingersite.com/wp-content/uploads/2024/03/cont-3.png'/>
                          </div>
                        </>
                        ) : (<></>) 
                      }
                      
                      {LocationData[activeTab].title === 'Chennai' ? (
                        <>
                          <div className='col-lg-4 mb-2'>
                            <img src='https://deepskyblue-gazelle-105215.hostingersite.com/wp-content/uploads/2024/03/cont-1.png'/>
                          </div>
                          <div className='col-lg-4'>
                            <img src='https://deepskyblue-gazelle-105215.hostingersite.com/wp-content/uploads/2024/03/cont-3.png'/>
                          </div>
                        </>
                        ) : (<></>) 
                      } */}
                  </div>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className='section enquiry'>
        <div className='container'>
          <div className='row'>
            <div className='col-lg-7'>
              <EnquiryForm/>
            </div>
            <div className='col-lg-5'>
              <h6 className='innerTwoH3' >Social Media</h6>
              <div className='social-media'>
                <a href="https://www.facebook.com/VKBuildingServices">
                  <img src='/images/facebook.png' className='social-media-list' alt='facebook.png' />
                </a>
                <a href="https://www.linkedin.com/company/vk-building-services-pvt-ltd-/">
                  <img src='/images/linkedin.png' className='social-media-list' alt='linkedin' />
                </a>
                <a href="https://www.youtube.com/@vkbuildingservices6575">
                  <img src='/images/youtube.png' className='social-media-list' alt='youtube' />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}



export async function getServerSideProps() {
  try {
    const response = await fetch(`${BASEPATH}graphql`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `
        query MyQuery2Copy {
          ourlocations {
            nodes {
              content
              ourlocationId
              title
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
        LocationData: data.data.ourlocations.nodes,
      },
    };
  } catch (error) {
    console.error('Error fetching data:', error);
    return {
      props: {
        pageData: null,
        error: 'Error fetching data',
      },
    };
  }
}
