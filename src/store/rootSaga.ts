import { all } from "redux-saga/effects";
import { orderSaga } from "../sagas/orderSaga";
import { postSaga } from "../sagas/postSaga";
import { usersSaga } from "../sagas/userSaga";

export default function* rootSaga() {
  yield all([orderSaga(), postSaga(), usersSaga()]);
}
