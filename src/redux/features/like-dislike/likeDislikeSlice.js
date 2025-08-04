import { createSlice } from '@reduxjs/toolkit'


const initialState ={
    likes: 5,
    dislikes: 10
}
const likeDislikeSlice = createSlice({
  name: 'likeDislike',
  initialState,
  reducers:{
    increaseLikes:(state)=>{
        state.likes += 1;
    },
    increaseDislikes:(state)=>{
        state.dislikes -= 1;
    },
    resetLikesDislikes:(state)=>{
        state.likes = 0,
        state.dislikes = 0
    }
  }
})
export const {increaseLikes,increaseDislikes,resetLikesDislikes} = likeDislikeSlice.actions;
export default likeDislikeSlice.reducer;