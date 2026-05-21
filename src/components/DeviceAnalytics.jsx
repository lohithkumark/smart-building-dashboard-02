import { useEffect, useState } from 'react'
import { fetchData } from '../services/api'

function DeviceAnalytics() {
  const [data, setData] = useState([])

  useEffect(() => {
    fetchData('analytics.json').then(setData)
  }, [])

  return (
    <div className="bg-white rounded-xl shadow-md p-5">
      <h2 className="text-xl font-bold mb-4">
        Device Analytics
      </h2>

      {data.map((item) => (
        <div
          key={item.month}
          className="mb-4 border rounded-lg p-3"
        >
          <h3 className="font-bold">{item.month}</h3>

          <p>Healthy: {item.healthy}</p>
          <p>Warning: {item.warning}</p>
          <p>Critical: {item.critical}</p>
        </div>
      ))}
    </div>
  )
}

export default DeviceAnalytics