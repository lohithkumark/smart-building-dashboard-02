import { useEffect, useState } from 'react'
import { fetchData } from '../services/api'

function OverviewCards() {
  const [data, setData] = useState(null)

  useEffect(() => {
    fetchData('overview.json').then(setData)
  }, [])

  if (!data) {
    return (
  <div className="text-center text-lg font-semibold">
    Loading Dashboard...
  </div>
)
  }

  const items = [
    ['Buildings', data.buildings],
    ['Users', data.users],
    ['Assets', data.assets],
    ['Devices', data.wirelessDevices],
    ['Health Score', data.healthScore],
    ['Work Orders', data.workOrders],
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {items.map(([title, value]) => (
        <div
          key={title}
          className="bg-white rounded-xl shadow-md p-4 hover:scale-105 transition duration-300"
        >
          <h2 className="text-gray-500 text-sm">{title}</h2>
          <p className="text-2xl font-bold mt-2">{value}</p>
        </div>
      ))}
    </div>
  )
}

export default OverviewCards