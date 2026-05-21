import { useEffect, useState } from 'react'
import { fetchData } from '../services/api'

function ProductUpdates() {
  const [updates, setUpdates] = useState([])

  useEffect(() => {
    fetchData('updates.json')
      .then(setUpdates)
      .catch((err) => console.log(err))
  }, [])

  return (
    <div className="bg-white rounded-xl shadow-md p-5 h-fit">
      <h2 className="text-xl font-bold mb-4">Product Updates</h2>

      <div className="space-y-4">
        {updates.map((item) => (
          <div
            key={item.id}
            className="border-l-4 border-blue-500 pl-4"
          >
            <h3 className="font-semibold">{item.title}</h3>

            <p className="text-sm text-gray-500">
              Version {item.version}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductUpdates