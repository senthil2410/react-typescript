import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../slice/authSlice";
import orderReducer from "@slice/orderSlice";
import userReducer from "@slice/userSlice"
import postReducer from "@slice/postSlice";
import createSagaMiddleware from "redux-saga";
import rootSaga from "./rootSaga";

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    auth: authReducer,
    order: orderReducer,
    user:userReducer,
    post: postReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: true }).concat(sagaMiddleware),
});
sagaMiddleware.run(rootSaga);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
