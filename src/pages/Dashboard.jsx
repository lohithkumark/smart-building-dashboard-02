import OverviewCards from '../components/OverviewCards'
import ProductUpdates from '../components/ProductUpdates'
import AssetHealth from '../components/AssetHealth'
import DeviceAnalytics from '../components/DeviceAnalytics'

function Dashboard() {
  return (
    <div className="min-h-screen p-6">
      <div className="bg-white rounded-xl shadow-md p-4 mb-6 flex justify-between items-center">
  <h1 className="text-3xl font-bold">
    Smart Building Dashboard
  </h1>

  <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">
    Admin
  </button>
</div>
      <OverviewCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <ProductUpdates />
        <DeviceAnalytics />
      </div>
        <div className="mt-6">
            <AssetHealth />
        </div>
    </div>
  )
}

export default Dashboard