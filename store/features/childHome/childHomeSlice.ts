import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import type { Git } from '../../../axios/types'

export interface childHome {
  git: Git | null
  loading: boolean
}

const initialState: childHome = {
  git: null,
  loading: false,
}

export const childHomeSlice = createSlice({
  name: 'childHomeStore',
  initialState,
  reducers: {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    fetchGitRequest(state, action: PayloadAction<string>) {
      state.loading = true
    },

    setGit(state, action: PayloadAction<Git>) {
      state.git = action.payload
      state.loading = false
    },
  }
})

export const { setGit, fetchGitRequest } = childHomeSlice.actions
export default childHomeSlice.reducer