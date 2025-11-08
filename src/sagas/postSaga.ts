import { SagaIterator } from "redux-saga";
import { fetchPosts } from "@services/postsService";
import {
  fetchPostsCancel,
  fetchPostsCancelled,
  fetchPostsFailure,
  fetchPostsRequest,
  fetchPostsSuccess,
  fetchPostsTimeout,
} from "@slice/postSlice";
import axios, { CancelTokenSource } from "axios";
import {
  call,
  cancelled,
  delay,
  put,
  race,
  take,
  takeLatest,
} from "redux-saga/effects";

import { getErrorMessage } from "@utils/errorHandler";

function* handlefetchPosts(): SagaIterator {
  const cancelSource: CancelTokenSource = axios.CancelToken.source();

  try {
    const { data, timeout, cancel } = yield race({
      data: call(fetchPosts, cancelSource),
      timeout: delay(6000),
      cancel: take(fetchPostsCancel.type),
    });

    if (cancel) {
      cancelSource.cancel("Request cancelled");
      yield put(fetchPostsCancelled());
    } else if (timeout) {
      cancelSource.cancel("Request timed out");
      yield put(fetchPostsTimeout());
    } else if (data) {
      yield put(fetchPostsSuccess(data));
    }
  } catch (error: unknown) {
    if (axios.isCancel(error)) {
      yield put(fetchPostsCancelled());
    } else {
      yield put(fetchPostsFailure(getErrorMessage(error)));
    }
  } finally {
    if (yield cancelled()) {
      yield put(fetchPostsCancelled());
    }
  }
}

export function* postSaga(): SagaIterator {
  yield takeLatest(fetchPostsRequest.type, handlefetchPosts);
}
