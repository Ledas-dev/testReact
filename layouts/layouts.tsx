import React from 'react'
import { Outlet, Link } from 'react-router-dom'

interface MainLayoutProps {
  title?: string
}

const Layouts: React.FC<MainLayoutProps> = ({
  title = 'Мой сайт'
}) => {
  return (
    <div className='layouts'>
      <header>
        <h1>{ title }</h1>
        <nav>
          <Link to='/'>Главная</Link>
          <Link to='NDS'>НДС</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default Layouts