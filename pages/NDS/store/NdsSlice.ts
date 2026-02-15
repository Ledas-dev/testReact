import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface CountNDS {
  priceWithNDS: number
  nds: number
}

const initialState: CountNDS = {
  priceWithNDS: 0,
  nds: 20
}

export const countNDSSlice = createSlice({
  name: 'countNDS',
  initialState,
  reducers: {
    countNDS: (state, value: PayloadAction<string>) => {
      state.priceWithNDS = Number(value.payload) * state.nds / 100 
    }
  }
})

export const { countNDS } = countNDSSlice.actions
export default countNDSSlice.reducer



