import { combineReducers, createStore } from "redux";
import { likeReducer } from "./reducers";
import { ADD_LIKES, RESET_LIKES } from "./actionsTypes";
// import { ADD_LIKES, RESET_LIKES } from "./actionsTypes";

// const reducer = combineReducers

const reducer = combineReducers({
  likes: likeReducer,
});

// const initialState = {
//   likes: {
//     value: 0,
//   },
// };

// const reducer = (state = initialState, action) => {
//   if (action.type === ADD_LIKES) {
//     return {
//       ...state,
//       likes: {
//         value: state.likes.value + action.payload.value,
//       },
//     };
//   }
//   if (action.type === RESET_LIKES) {
//     return {
//       ...state,
//       likes: {
//         value: 0,
//       },
//     };
//   }

//   return state;
// };

export const store = createStore(reducer);
