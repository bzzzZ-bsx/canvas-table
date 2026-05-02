import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// 顾客主视角页面
import HomePage from './pages/HomePage'
import CreatorHallPage from './pages/CreatorHallPage'
import ProfilePage from './pages/ProfilePage'
import BookingPage from './pages/BookingPage'
import RestaurantsPage from './pages/RestaurantsPage'
import WorkDetailPage from './pages/WorkDetailPage'

// 创作者后台
import CreatorLayout from './layouts/CreatorLayout'
import CreatorWorksPage from './pages/creator/CreatorWorksPage'
import CreatorCreatePage from './pages/creator/CreatorCreatePage'
import CreatorAnalyticsPage from './pages/creator/CreatorAnalyticsPage'

// 商家后台
import MerchantLayout from './layouts/MerchantLayout'
import MerchantDashboardPage from './pages/merchant/MerchantDashboardPage'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        <Routes>
          {/* 顾客主视角 - 首页 */}
          <Route path="/" element={<HomePage />} />

          {/* 顾客主视角 - 页面 */}
          <Route path="/restaurants" element={<RestaurantsPage />} />
          <Route path="/creator-hall" element={<CreatorHallPage />} />
          <Route path="/work/:id" element={<WorkDetailPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/profile" element={<ProfilePage />} />

          {/* 创作者后台 /admin/creator */}
          <Route path="/admin/creator" element={<CreatorLayout />}>
            <Route index element={<CreatorWorksPage />} />
            <Route path="create" element={<CreatorCreatePage />} />
            <Route path="analytics" element={<CreatorAnalyticsPage />} />
          </Route>

          {/* 商家后台 /admin/merchant */}
          <Route path="/admin/merchant" element={<MerchantLayout />}>
            <Route index element={<MerchantDashboardPage />} />
            <Route path="restaurant" element={<MerchantDashboardPage />} />
            <Route path="menu" element={<MerchantDashboardPage />} />
            <Route path="works" element={<MerchantDashboardPage />} />
            <Route path="equipment" element={<MerchantDashboardPage />} />
            <Route path="orders" element={<MerchantDashboardPage />} />
          </Route>
        </Routes>
      </div>
    </Router>
  )
}

export default App
