import { call, put, takeLatest } from 'redux-saga/effects'

import { setGit, fetchGitRequest } from './childHomeSlice'
import { gitApi } from '../../../axios/axios'
import type { Git } from '../../../axios/types'

const loadGit = async (id: string) =>  {
  try {
    const response = await gitApi.getGit(id)
    return response.data
  } catch(error) {
    console.log('error')
    throw error
  }
}

function* fetchGitWorker({payload} : ReturnType<typeof fetchGitRequest>) {
  const data: Git = yield call(loadGit, payload)
  yield put(setGit(data))
}

export function* childHomeSaga() {
  yield takeLatest(fetchGitRequest.type, fetchGitWorker)
}