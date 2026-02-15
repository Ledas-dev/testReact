
import { renderRoutes, routes } from '../routes/routes'
import { Routes, BrowserRouter } from 'react-router-dom'

const App: React.FC = () =>  {

  return (
    <BrowserRouter>
      <Routes>
        {renderRoutes(routes)}
      </Routes>
    </BrowserRouter>
  )
}

export default App
