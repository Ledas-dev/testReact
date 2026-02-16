import { createSlice } from '@reduxjs/toolkit'

import type { Git } from '../../../axios/types'

export interface home {
  gits: Git[]
  loading: boolean
  filterGits: Git[]
}

const initialState: home = {
  gits: [],
  loading: false,
  filterGits: []
}

export const homeSlice = createSlice({
  name: 'homeStore',
  initialState,
  reducers: {
    fetchGitsRequest(state) {
      state.loading = true
    },

    setGits(state, action) {
      state.gits = action.payload
      state.loading = false
    },

    searchGits(state, action) {
      state.filterGits = state.gits.filter(value => {
        return value?.user?.login.includes(action.payload)
      })
    }
  }
})

export const { setGits, fetchGitsRequest, searchGits } = homeSlice.actions
export default homeSlice.reducer