import React from 'react';

const ResumeSection = () => {
  return (
    <section
      className='page-section'
      id='resume'
      style={{
        background: 'linear-gradient(135deg, #1e1e2f 0%, #0f0f16 100%)',
        color: '#fff',
      }}
    >
      <div className='container'>
        <h2
          className='page-section-heading text-center text-uppercase mb-0'
          style={{
            color: '#fff',
            background: 'linear-gradient(90deg, #c31432, #240b36)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 'bold',
            letterSpacing: '2px',
          }}
        >
          My Resume
        </h2>
        <div className='divider-custom'>
          <div
            className='divider-custom-line'
            style={{ backgroundColor: '#c31432' }}
          />
          <div className='divider-custom-icon' style={{ color: '#c31432' }}>
            <i className='fas fa-file-alt' />
          </div>
          <div
            className='divider-custom-line'
            style={{ backgroundColor: '#c31432' }}
          />
        </div>

        {/* Professional Summary */}
        <div className='row mb-5'>
          <div className='col-lg-9 mx-auto text-center'>
            <p
              className='lead'
              style={{
                color: '#d1d5db',
                fontSize: '1.1rem',
                lineHeight: '1.7',
                fontWeight: '300',
              }}
            >
              Frontend Developer with 6+ years of experience building scalable
              web and mobile applications using React, React Native, Redux, and
              TypeScript. Delivered high-impact digital platforms for the
              Government of India, enterprise call-center systems, travel
              booking products for the Middle East, and consumer social apps.
              Strong focus on clean UI architecture, API integration,
              performance optimization, and cross-platform delivery.
            </p>
          </div>
        </div>

        <div className='row'>
          {/* Left Column: Experience & Education */}
          <div className='col-lg-7 mb-4'>
            <h3
              className='text-uppercase mb-4'
              style={{
                color: '#fff',
                fontWeight: 'bold',
                borderBottom: '2px solid #c31432',
                paddingBottom: '10px',
                display: 'inline-block',
              }}
            >
              Professional Experience
            </h3>

            <div
              className='timeline-container'
              style={{
                borderLeft: '2px solid #c31432',
                paddingLeft: '20px',
                marginLeft: '10px',
                marginTop: '20px',
              }}
            >
              <div className='mb-4 position-relative'>
                <h5 className='mb-1' style={{ color: '#f8f9fa', fontWeight: '600' }}>
                  Frontend Developer · Triaxa (Contract)
                </h5>
                <p className='mb-2' style={{ color: '#c31432', fontWeight: '500' }}>
                  <small>Aug 2025 – Dec 2026</small>
                </p>
                <ul
                  className='text-muted'
                  style={{ fontSize: '15px', color: '#a1a1aa', textAlign: 'justify' }}
                >
                  <li>
                    Building a full-featured email marketing platform
                    (Mailchimp-style) with modern React architecture.
                  </li>
                  <li>
                    Implementing campaign builders, audience segmentation UI,
                    analytics dashboards, and responsive templates.
                  </li>
                </ul>
              </div>

              <div className='mb-4 position-relative'>
                <h5 className='mb-1' style={{ color: '#f8f9fa', fontWeight: '600' }}>
                  Frontend Developer · ChainScript Labs Pvt. Ltd (Contract)
                </h5>
                <p className='mb-2' style={{ color: '#c31432', fontWeight: '500' }}>
                  <small>Feb 2025 – May 2025</small>
                </p>
                <ul
                  className='text-muted'
                  style={{ fontSize: '15px', color: '#a1a1aa', textAlign: 'justify' }}
                >
                  <li>
                    Developed the Android version of Karma League — a social
                    media app similar to Instagram for a Dubai-based client.
                  </li>
                  <li>
                    Used React Native, Redux, JavaScript, and TypeScript to
                    deliver feeds, stories, messaging, and profile experiences.
                  </li>
                </ul>
              </div>

              <div className='mb-4 position-relative'>
                <h5 className='mb-1' style={{ color: '#f8f9fa', fontWeight: '600' }}>
                  Frontend Developer · Contactpoint 360
                </h5>
                <p className='mb-2' style={{ color: '#c31432', fontWeight: '500' }}>
                  <small>Jan 2024 – Dec 2024</small>
                </p>
                <ul
                  className='text-muted'
                  style={{ fontSize: '15px', color: '#a1a1aa' , textAlign: 'justify'}}
                >
                  <li>
                    Owned development of Scheduler — an internal portal used by
                    call-center executives for scheduling and workforce
                    management.
                  </li>
                  <li>
                    Built dynamic interfaces with React, Redux & JavaScript;
                    integrated APIs and optimized performance for daily
                    operational use.
                  </li>
                  <li>
                    Collaborated with backend teams to deliver features that
                    streamlined call scheduling workflows.
                  </li>
                </ul>
              </div>

              <div className='mb-4 position-relative'>
                <h5 className='mb-1' style={{ color: '#f8f9fa', fontWeight: '600' }}>
                  Software Developer · Gaia
                </h5>
                <p className='mb-2' style={{ color: '#c31432', fontWeight: '500' }}>
                  <small>Feb 2022 – Dec 2023</small>
                </p>
                <ul
                  className='text-muted'
                  style={{ fontSize: '15px', color: '#a1a1aa', textAlign: 'justify' }}
                >
                  <li>
                    Key contributor to multiple high-visibility platforms for
                    the Government of India using React, Redux, TypeScript, and
                    React Native.
                  </li>
                  <li>
                    Notable projects: CITIIS (NIUA), MAARG (Startup India),
                    Bharat – Mother of Democracy (IGNCA), Sengol 1947, and
                    Sansad Ki Kala.
                  </li>
                  <li>
                    Delivered interactive UIs, performance optimizations, and
                    accessible navigation for large public audiences.
                  </li>
                </ul>
              </div>

              <div className='mb-4 position-relative'>
                <h5 className='mb-1' style={{ color: '#f8f9fa', fontWeight: '600' }}>
                  Software Engineer · Estea Traveltech Labs Pvt. Ltd
                </h5>
                <p className='mb-2' style={{ color: '#c31432', fontWeight: '500' }}>
                  <small>Apr 2021 – Feb 2022</small>
                </p>
                <ul
                  className='text-muted'
                  style={{ fontSize: '15px', color: '#a1a1aa', textAlign: 'justify' }}
                >
                  <li>
                    Developed hotel and flight booking experiences for the
                    Middle East market using React, Redux, React Native, and
                    JavaScript.
                  </li>
                  <li>
                    Created user-friendly booking flows, integrated third-party
                    travel APIs, and optimized frontend performance.
                  </li>
                </ul>
              </div>

              <div className='mb-4 position-relative'>
                <h5 className='mb-1' style={{ color: '#f8f9fa', fontWeight: '600' }}>
                  React Developer · 99ideas Infotech Pvt. Ltd
                </h5>
                <p className='mb-2' style={{ color: '#c31432', fontWeight: '500' }}>
                  <small>Feb 2020 – Apr 2021</small>
                </p>
                <ul
                  className='text-muted'
                  style={{ fontSize: '15px', color: '#a1a1aa', textAlign: 'justify' }}
                >
                  <li>
                    Built exam admission portals for Indian education clients
                    using React, Redux, Node.js, TypeScript, and React Native.
                  </li>
                  <li>
                    Implemented dynamic forms, secure data handling, real-time
                    updates, and high-traffic optimizations during peak periods.
                  </li>
                </ul>
              </div>
            </div>

            <h3
              className='text-uppercase mb-4 mt-5'
              style={{
                color: '#fff',
                fontWeight: 'bold',
                borderBottom: '2px solid #c31432',
                paddingBottom: '10px',
                display: 'inline-block',
              }}
            >
              Education
            </h3>
            <div
              className='mb-3 p-3'
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '8px',
                borderLeft: '3px solid #c31432',
              }}
            >
              <h5 className='mb-1' style={{ color: '#f8f9fa' }}>
                PGDM / MBA
              </h5>
              <p className='mb-0' style={{ color: '#a1a1aa' }}>
                Welingkar Institute of Management · 2020
              </p>
            </div>
            <div
              className='mb-3 p-3'
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '8px',
                borderLeft: '3px solid #c31432',
              }}
            >
              <h5 className='mb-1' style={{ color: '#f8f9fa' }}>
                B.Tech
              </h5>
              <p className='mb-0' style={{ color: '#a1a1aa' }}>
                Sunrise University · 2015
              </p>
            </div>
          </div>

          {/* Right Column: Skills & Selected Projects */}
          <div className='col-lg-5 mb-4'>
            {/* Skills Card */}
            <div
              className='card mb-4 border-0'
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                borderRadius: '15px',
                boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <div className='card-body p-4'>
                <h4
                  className='text-uppercase mb-4'
                  style={{
                    color: '#c31432',
                    fontWeight: 'bold',
                    letterSpacing: '1px',
                  }}
                >
                  Technical Skills
                </h4>

                <div className='mb-3'>
                  <strong style={{ color: '#f8f9fa' }}>Frontend:</strong>{' '}
                  <span style={{ color: '#a1a1aa' }}>
                    React, JavaScript (ES6+), TypeScript, HTML5, CSS3
                  </span>
                </div>
                <div className='mb-3'>
                  <strong style={{ color: '#f8f9fa' }}>Mobile:</strong>{' '}
                  <span style={{ color: '#a1a1aa' }}>React Native</span>
                </div>
                <div className='mb-3'>
                  <strong style={{ color: '#f8f9fa' }}>State & Data:</strong>{' '}
                  <span style={{ color: '#a1a1aa' }}>
                    Redux, REST API Integration
                  </span>
                </div>
                <div className='mb-3'>
                  <strong style={{ color: '#f8f9fa' }}>Styling:</strong>{' '}
                  <span style={{ color: '#a1a1aa' }}>
                    Tailwind CSS, Bootstrap, Material UI, Ant Design, SASS,
                    Responsive Design
                  </span>
                </div>
                <div className='mb-0'>
                  <strong style={{ color: '#f8f9fa' }}>Other:</strong>{' '}
                  <span style={{ color: '#a1a1aa' }}>
                    Node.js (basic), Cross-platform development, Performance
                    optimization
                  </span>
                </div>
              </div>
            </div>

            {/* Projects Card */}
            <div
              className='card mb-4 border-0'
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                borderRadius: '15px',
                boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <div className='card-body p-4'>
                <h4
                  className='text-uppercase mb-4'
                  style={{
                    color: '#c31432',
                    fontWeight: 'bold',
                    letterSpacing: '1px',
                  }}
                >
                  Selected Projects
                </h4>
                <ul className='list-unstyled mb-0'>
                  {[
                    { name: 'CITIIS', url: 'https://citiis.niua.in/' },
                    {
                      name: 'MAARG (Startup India)',
                      url: 'https://maarg.startupindia.gov.in/',
                    },
                    {
                      name: 'Bharat Mother of Democracy',
                      url: 'https://bharatmotherofdemocracy.ignca.gov.in/',
                    },
                    {
                      name: 'Sengol 1947',
                      url: 'https://sengol1947.ignca.gov.in/',
                    },
                    {
                      name: 'Sansad Ki Kala',
                      url: 'https://sansadkikala.ignca.gov.in/',
                    },
                    { name: 'Loom Freight', url: 'https://loomfreight.com/' },
                    {
                      name: 'Arsh Industries',
                      url: 'https://arshindustries.net/',
                    },
                  ].map((project, idx) => (
                    <li className='mb-3' key={idx}>
                      <a
                        href={project.url}
                        target='_blank'
                        rel='noreferrer'
                        className='text-decoration-none d-flex align-items-center'
                        style={{
                          color: '#d1d5db',
                          transition: 'color 0.2s',
                        }}
                        onMouseOver={(e) =>
                          (e.currentTarget.style.color = '#c31432')
                        }
                        onMouseOut={(e) =>
                          (e.currentTarget.style.color = '#d1d5db')
                        }
                      >
                        <div
                          style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            backgroundColor: '#c31432',
                            marginRight: '12px',
                          }}
                        ></div>
                        {project.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
           
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;