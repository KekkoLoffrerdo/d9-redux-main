import { createStore, combineReducers } from "redux"
import favouritesReducer from "../reducers/favouritesReducer"

const rootReducer = combineReducers({
  favourites: favouritesReducer,
})

const store = createStore(
  rootReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ &&
    window.__REDUX_DEVTOOLS_EXTENSION__()
)

export default store
