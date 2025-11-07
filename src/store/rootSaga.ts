import { all } from "redux-saga/effects";
import { orderSaga } from "../sagas/orderSaga"

export default function* rootSaga() {
  yield all([orderSaga()]);
}
