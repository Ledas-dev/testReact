import type { ReactNode } from "react"
import { lazy } from "react"
import Layouts from "../layouts/layouts.tsx"
import { Route } from 'react-router-dom'

const Home = lazy(() => import('../pages/Home/Home.tsx'))
const NDS = lazy(() => import('../pages/NDS/NDS.tsx'))
const ChildHome = lazy(() => import('../pages/Home/ChildHome/ChildHome.tsx'))

export interface AppRoute {
  path?: string,
  index?: boolean,
  element?: ReactNode,
  title?: string,
  children?: AppRoute[],
  inMenu?: boolean
}

export const routes: AppRoute[] = [{
  path: '/',
  element: <Layouts />,
  children: [
    {
      index: true,
      element: <Home />,
      title: 'Главная',
    },
    {
      path: ':id',
      element: <ChildHome />,
      title: 'Ссылка',
    },
    {
      path: 'NDS',
      element: <NDS />,
      title: 'О нас',
      inMenu: true
    },
  ]
}]

export const renderRoutes = (routesArray: AppRoute[]) => {
  return routesArray.map((route, index) => {
    if (route.children) {
      return (
        <Route 
          key={index} 
          path={route.path} 
          element={route.element}
        >
          {renderRoutes(route.children)}
        </Route>
      )
    }
    
    if (route.index) {
      return <Route key={index} index element={route.element} />
    }
    
    return (
      <Route 
        key={index} 
        path={route.path} 
        element={route.element} 
      />
    )
  })
}