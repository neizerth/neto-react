import { ADD_LIKES, RESET_LIKES } from "./actionsTypes";

export const addLikes = (value = 1) => ({
  type: ADD_LIKES,
  payload: {
    value,
  },
});

// action creator
export const resetLikes = () => ({
  type: RESET_LIKES,
});
