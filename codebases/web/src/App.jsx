import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LayoutContainer from './components/Layout/Layout.container'
import UrlShortenerContainer from './components/UrlShortener/UrlShortener.container'
import HistoryListContainer from './components/HistoryList/HistoryList.container'
import RedirectHandlerContainer from './components/RedirectHandler/RedirectHandler.container'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LayoutContainer />}>
          <Route index element={<UrlShortenerContainer />} />
          <Route path="historico" element={<HistoryListContainer />} />
        </Route>
        <Route path="/:shortCode" element={<RedirectHandlerContainer />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
