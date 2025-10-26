import React, { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Create LARGE custom pin icon (50x50px)
const createBigFoodPin = () => {
  return L.divIcon({
    html: `
      <div style="
        position: relative;
        width: 50px;
        height: 50px;
      ">
        <div style="
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 0;
          border-left: 25px solid transparent;
          border-right: 25px solid transparent;
          border-top: 45px solid #10b981;
          filter: drop-shadow(0 4px 6px rgba(0,0,0,0.3));
        "></div>
        <div style="
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 45px;
          height: 45px;
          background: #10b981;
          border-radius: 50% 50% 50% 0;
          transform: translateX(-50%) rotate(-45deg);
          border: 4px solid white;
          box-shadow: 0 4px 8px rgba(0,0,0,0.3);
        "></div>
        <div style="
          position: absolute;
          top: 8px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 22px;
          z-index: 10;
        ">🍲</div>
      </div>
    `,
    className: '',
    iconSize: [50, 50],
    iconAnchor: [25, 50],
    popupAnchor: [0, -50]
  })
}

const MapComponent = ({ center, zoom = 13, markers = [], onLocationSelect, height = '500px' }) => {
  const [mapCenter, setMapCenter] = useState(center || [17.3850, 78.4867])
  const bigFoodPin = createBigFoodPin()

  useEffect(() => {
    if (center) {
      setMapCenter(center)
    }
  }, [center])

  console.log('MapComponent - Center:', mapCenter)
  console.log('MapComponent - Markers:', markers)

  return (
    <div style={{ position: 'relative' }}>
      <MapContainer
        center={mapCenter}
        zoom={zoom}
        style={{ height, width: '100%', borderRadius: '8px' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {markers && markers.length > 0 && markers.map((marker, index) => {
          console.log(`Rendering marker ${index}:`, marker.latitude, marker.longitude)
          return (
            <Marker
              key={marker.id || index}
              position={[marker.latitude, marker.longitude]}
              icon={bigFoodPin}
            >
              <Popup maxWidth={300} minWidth={250}>
                <div style={{ minWidth: '250px', fontFamily: 'sans-serif' }}>
                  {marker.food_image && (
                    <img 
                      src={marker.food_image} 
                      alt="Food" 
                      style={{ 
                        width: '100%', 
                        height: '150px', 
                        objectFit: 'cover', 
                        borderRadius: '8px', 
                        marginBottom: '12px' 
                      }} 
                    />
                  )}
                  <h3 style={{ 
                    margin: '0 0 12px 0', 
                    fontSize: '18px', 
                    fontWeight: 'bold',
                    color: '#1f2937'
                  }}>
                    {marker.description}
                  </h3>
                  <p style={{ margin: '8px 0', fontSize: '14px', color: '#4b5563' }}>
                    <strong>Quantity:</strong> {marker.quantity} {marker.unit}
                  </p>
                  <p style={{ margin: '8px 0', fontSize: '14px', color: '#4b5563' }}>
                    <strong>Serves:</strong> {marker.enough_for} people
                  </p>
                  {marker.donor && (
                    <p style={{ margin: '8px 0', fontSize: '14px', color: '#4b5563' }}>
                      <strong>Donor:</strong> {marker.donor.full_name}
                    </p>
                  )}
                  <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                    {marker.onDirections && (
                      <button 
                        onClick={() => marker.onDirections(marker.latitude, marker.longitude, marker.donor?.full_name || 'Location')} 
                        style={{
                          flex: 1,
                          padding: '12px',
                          background: '#4285f4',
                          color: 'white',
                          border: 'none',
                          borderRadius: '8px',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          fontSize: '14px',
                          transition: 'all 0.2s'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#3367d6'}
                        onMouseOut={(e) => e.target.style.background = '#4285f4'}
                      >
                        📍 Directions
                      </button>
                    )}
                    {marker.onClaim && (
                      <button 
                        onClick={() => marker.onClaim(marker.id)} 
                        style={{
                          flex: 1,
                          padding: '12px',
                          background: '#10b981',
                          color: 'white',
                          border: 'none',
                          borderRadius: '8px',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          fontSize: '14px',
                          transition: 'all 0.2s'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#059669'}
                        onMouseOut={(e) => e.target.style.background = '#10b981'}
                      >
                        ✓ Claim
                      </button>
                    )}
                  </div>
                </div>
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>
      
      <div style={{
        position: 'absolute',
        bottom: '20px',
        right: '20px',
        background: 'white',
        padding: '12px 20px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        fontSize: '16px',
        fontWeight: 'bold',
        zIndex: 1000,
        border: '2px solid #10b981'
      }}>
        🍲 {markers.length} Food Donations
      </div>
    </div>
  )
}

export default MapComponent
