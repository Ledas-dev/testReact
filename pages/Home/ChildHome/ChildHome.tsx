import { useEffect } from 'react'
import { useParams } from 'react-router-dom'

import { useAppDispatch, useAppSelector } from '../../../store/hook'
import { fetchGitRequest } from "../../../store/features/childHome/childHomeSlice"

const ChildHome: React.FC = () => {
  const git = useAppSelector(state => state.childHomeStore.git)
  const { id } = useParams<{id?: string}>() 
  const dispatch = useAppDispatch()

  useEffect(() => {
    try {
      if (id)
        dispatch(fetchGitRequest(id))
    } catch {
      console.log(1)
    }
  }, [dispatch, id])

  return (
    <div>
      {git?.user?.login}
    </div>
  )
}

export default ChildHome