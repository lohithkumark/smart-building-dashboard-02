import { useEffect, useState } from 'react'
import { fetchData } from '../services/api'

function AssetHealth() {
  const [data, setData] = useState([])

  useEffect(() => {
    fetchData('assets.json').then(setData)
  }, [])

  return (
    <div className="bg-white rounded-xl shadow-md p-5">
      <h2 className="text-xl font-bold mb-4">Asset Health</h2>

      {data.map((building) => (
        <div key={building.building} className="mb-4">
          <h3 className="font-bold text-lg mb-2">
            {building.building}
          </h3>

          {building.floors.map((floor) => (
            <div
              key={floor.name}
              className="bg-gray-100 p-3 rounded-lg mb-2"
            >
              <p className="font-semibold">{floor.name}</p>
              <p>Healthy: {floor.assets.healthy}</p>
              <p>Warning: {floor.assets.warning}</p>
              <p>Critical: {floor.assets.critical}</p>
            </div>
          ))}
        </div>
      ))}
       </div>
  )
}

export default AssetHealth