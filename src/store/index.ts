import { configureStore, createSlice } from "@reduxjs/toolkit";

const initialState = {counter : 0 , showCounter: true};

const counterSlice = createSlice({
    name : 'counter',
    initialState: initialState,
    reducers: {
        increment(state){
            state.counter++;
        },
        decrement(state){
            state.counter--;
        }
    }
});


const store = configureStore({
    reducer: { counter : counterSlice.reducer }
});

export const reduxAction = counterSlice.actions
export default store;

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch