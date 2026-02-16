import { useEffect } from 'react'
import { Link } from 'react-router-dom'

import { Input } from '../../components/Input/Input'

import { useAppSelector, useAppDispatch } from '../../store/hook'
import { fetchGitsRequest, searchGits } from '../../store/features/home/homeSlice'
import { searchScheme } from './scheme/scheme'

const Home: React.FC = () => {
  const filterGits = useAppSelector(state => state.homeStore.filterGits)
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(fetchGitsRequest())
  }, [dispatch])

  const handleChildValue = (value: string): void => {
    dispatch(searchGits(value))
  }

  const listGits = () => {
    const listItem = filterGits.map(value => {
      return <Link to={"" + value.number} key={value.id}>
        <div>{value?.user?.login}</div>
      </Link>
    })

    return listItem
  }

  return (
    <>
      <h2>Home</h2>
      <Input placeholder="Поиск" onSend={handleChildValue} validationSchema={searchScheme}></Input>
      <div>
        {listGits()}
      </div>
    </>
  )
}

export default Home
