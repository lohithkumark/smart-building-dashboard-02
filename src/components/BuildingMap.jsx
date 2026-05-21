import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { fetchData } from '../services/api'

function BuildingMap() {
  const [locations, setLocations] = useState([])

  useEffect(() => {
    fetchData('map.json').then(setLocations)
  }, [])

  return (
    <div className="bg-white rounded-xl shadow-md p-5">
      <h2 className="text-xl font-bold mb-4">Building Map</h2>

      <MapContainer
        center={[12.914, 77.60]}
        zoom={13}
        style={{ height: '400px', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
        />

        {locations.map((item) => (
          <Marker
            key={item.id}
            position={item.geoLocation}
          >
            <Popup>
              <h3>{item.name}</h3>
              <p>Health Score: {item.healthScore}</p>
            </Popup>
            </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

export default BuildingMap