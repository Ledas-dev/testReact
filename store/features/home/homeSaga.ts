import { call, put, takeLatest } from 'redux-saga/effects'

import { setGits, fetchGitsRequest, searchGits } from './homeSlice'
import { gitsApi } from '../../../axios/axios'
import type { Git } from '../../../axios/types'

const loadGit = async () => {
  try {
    const response = await gitsApi.getAll()

    return response.data
  } catch {
    console.log('error')
  }
}

function* fetchGitsWorker() {
  const data: Git[] = yield call(loadGit)
  yield put(setGits(data))
  yield put(searchGits(''))
}

export function* homeSaga() {
  yield takeLatest(fetchGitsRequest.type, fetchGitsWorker)
}