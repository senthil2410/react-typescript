import { call, put, takeEvery } from "redux-saga/effects";
import {
  fetchUserRequest,
  fetchUserSuccess,
  fetchUserFailure,
} from "@slice/userSlice";
import { getErrorMessage } from "@utils/errorHandler";
import { User } from "types/AuthState";
import { fetchAllUsers } from "@services/loginService";

export function* handleFetchUsers() {
  try {
    const users: User[] = yield call(fetchAllUsers);
    yield put(fetchUserSuccess(users));
  } catch (error: unknown) {
    yield put(fetchUserFailure(getErrorMessage(error)));
  }
}

export function* usersSaga() {
  yield takeEvery(fetchUserRequest.type, handleFetchUsers);
}
