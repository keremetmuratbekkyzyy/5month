import {configureStore, createSlice} from '@reduxjs/toolkit'

const cartSlice = createSlice( {//createSlice для создания слайса 
    name: 'cart',
    initialState: {
        items:[]
    },
    reducers: {
        add(state, action){
            const found = state.items.find((i)=> i.id === action.payload.id);
            if (found ) found.qty +=1
            else state.items.push({...action.payload, qty:1})

        },
        remove(state, action) {
            state.items= state.items.filter((i)=> i.id !== action.payload.id)
        },
        changeQty(state, action) {
            const { id, delta } = action.payload

            const item = state.items.find((i)=> i.id===id)
            if (!item) return

            item.qty += delta
            if(item.qty <=0) state.items = state.items.filter((i) => i.id!== id)
        },
        clear (state) {
            state.items = []
        }
    }

})  
export const {add, remove, changeQty, clear}= cartSlice.actions
export const store=configureStore({
    reducer: {
        cart: cartSlice.reducer,
    }
})