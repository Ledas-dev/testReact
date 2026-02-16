import { configureStore } from '@reduxjs/toolkit'
import createSagaMiddleware from 'redux-saga'

import countNDS from "../pages/NDS/store/NdsSlice"
import homeSlice from "./features/home/homeSlice"
import { homeSaga } from "./features/home/homeSaga"
import { childHomeSaga } from './features/childHome/childHomeSaga'
import childHomeStore from "./features/childHome/childHomeSlice"


const sagaMiddleware = createSagaMiddleware()

export const store = configureStore({
  reducer: {
    countNDS: countNDS,
    homeStore: homeSlice,
    childHomeStore: childHomeStore
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware)
})

sagaMiddleware.run(homeSaga)
sagaMiddleware.run(childHomeSaga)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store