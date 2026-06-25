import { ADD_LIKES, RESET_LIKES } from "./actionsTypes";

const initialState = {
  value: 0,
};

export const likeReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_LIKES:
      return {
        ...state,
        value: state.value + action.payload.value,
      };
    case RESET_LIKES:
      return {
        ...state,
        value: 0,
      };
  }

  return state;
};
