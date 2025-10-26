import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div style={{ background: '#F7FDF7', minHeight: '100vh', fontFamily: 'Nunito, sans-serif' }}>
      {/* Topbar/Menu */}
      <header style={{
        background: 'white',
        padding: '16px 0',
        borderBottom: '1px solid #e1eedd',
        position: 'sticky',
        top: 0,
        zIndex: 10
      }}>
        <div style={{
          display: 'flex',
          maxWidth: 1200,
          margin: '0 auto',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{
              fontWeight: 'bold',
              fontSize: 24,
              color: '#388E3C'
            }}>🍊 FoodShare</span>
          </div>
          <nav style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
            <Link to="/projects" className="nav-link">Projects</Link>
            <Link to="/news" className="nav-link">News</Link>
            <Link to="/campaigns" className="nav-link">Campaigns</Link>
            <Link to="/login">
              <button type="button" style={{
                background: '#212121',
                color: 'white',
                border: 'none',
                borderRadius: 20,
                padding: '8px 22px',
                fontWeight: 600,
                marginLeft: 14,
                cursor: 'pointer'
              }}>Contact Us</button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{
        background: 'white',
        padding: '48px 0 0 0',
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40
      }}>
        <div style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '0 24px',
          textAlign: 'center'
        }}>
          <h1 style={{
            fontWeight: 800,
            fontSize: '2.9rem',
            color: '#202b18',
            lineHeight: '1.18'
          }}>
            Join us in the <span style={{
              background: '#A6ED84',
              borderRadius: '0.7em',
              padding: '0.08em 0.23em',
              fontWeight: 900
            }}>fight</span> for<br />the environment
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: '#445d49',
            margin: '22px 0 38px'
          }}>
            We are an organization that connects donors with those in need <br />
            to reduce food waste and foster a greener planet.
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 18,
            marginBottom: 38,
            flexWrap: 'wrap'
          }}>
            <Link to="/donate" style={{
              background: '#388E3C',
              color: 'white',
              border: 'none',
              borderRadius: 32,
              padding: '16px 38px',
              fontSize: 18,
              fontWeight: 700,
              boxShadow: '0 6px 22px #389e3ce0',
              textDecoration: 'none'
            }}>Donate Food</Link>
            <Link to="/find-food" style={{
              background: 'white',
              color: '#388E3C',
              border: '2px solid #388E3C',
              borderRadius: 32,
              padding: '16px 38px',
              fontSize: 18,
              fontWeight: 700,
              textDecoration: 'none'
            }}>Find Food</Link>
          </div>
        </div>
      </section>

      {/* Featured Highlights */}
      <section style={{
        background: 'transparent',
        padding: '36px 0 50px 0',
        width: '100%'
      }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 26,
          justifyContent: 'center',
          maxWidth: 1100,
          margin: '0 auto'
        }}>
          {/* Card 1 */}
          <div style={{
            background: '#E1EEDD',
            borderRadius: 28,
            padding: 22,
            minWidth: 220,
            maxWidth: 260,
            boxShadow: '0 6px 16px #bddfb01a',
            textAlign: 'left'
          }}>
            <b style={{ fontSize: 18, color: '#212221' }}>+2,500 meals saved</b>
            <div style={{ fontSize: 14, margin: '8px 0', color: '#465c2a' }}>
              More than 2,500 meals were saved from waste last month.
            </div>
          </div>
          {/* Card 2 */}
          <div style={{
            background: '#F2FEE6',
            borderRadius: 28,
            padding: 22,
            minWidth: 220,
            maxWidth: 260,
            boxShadow: '0 6px 16px #cdfcb099',
            textAlign: 'left'
          }}>
            <b style={{ fontSize: 18, color: '#212221' }}>500+ active users</b>
            <div style={{ fontSize: 14, margin: '8px 0', color: '#465c2a' }}>
              Be a part of our growing food saver community.
            </div>
          </div>
          {/* Card 3 */}
          <div style={{
            background: '#DAFAD6',
            borderRadius: 28,
            padding: 22,
            minWidth: 220,
            maxWidth: 260,
            boxShadow: '0 6px 16px #72c38519',
            textAlign: 'left'
          }}>
            <b style={{ fontSize: 18, color: '#212221' }}>🌱 Environmental Impact</b>
            <div style={{ fontSize: 14, margin: '8px 0', color: '#465c2a' }}>
              Our members help reduce carbon emissions and waste, creating a greener future.
            </div>
          </div>
          {/* Card 4 */}
          <div style={{
            background: '#F1FBEA',
            borderRadius: 28,
            padding: 22,
            minWidth: 220,
            maxWidth: 260,
            boxShadow: '0 6px 16px #1ecd888f',
            textAlign: 'left'
          }}>
            <b style={{ fontSize: 18, color: '#212221' }}>Instant Connection</b>
            <div style={{ fontSize: 14, margin: '8px 0', color: '#465c2a' }}>
              Find, claim, and arrange food pickups instantly via our platform.
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section style={{
        background: '#E1EEDD',
        padding: '56px 0 32px 0',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32
      }}>
        <div style={{
          textAlign: 'center',
          maxWidth: 900,
          margin: '0 auto'
        }}>
          <h2 style={{ color: '#183718', fontWeight: 800, fontSize: 32 }}>
            Ready to make a difference?
          </h2>
          <p style={{ fontSize: 18, color: '#33691E', margin: '8px 0 32px 0' }}>
            Every donation helps save food and reduces waste.
          </p>
          <div style={{ display: 'inline-flex', gap: 20 }}>
            <Link to="/signup" style={{
              background: '#388E3C',
              color: 'white',
              border: 'none',
              borderRadius: 32,
              padding: '16px 38px',
              fontSize: 18,
              fontWeight: 700,
              boxShadow: '0 6px 22px #388E3C19',
              textDecoration: 'none'
            }}>
              Get Started Today
            </Link>
            <Link to="/impact" style={{
              border: '2px solid #388E3C',
              color: '#388E3C',
              borderRadius: 32,
              padding: '16px 38px',
              fontSize: 18,
              fontWeight: 700,
              background: 'transparent',
              textDecoration: 'none'
            }}>
              View Our Impact
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
