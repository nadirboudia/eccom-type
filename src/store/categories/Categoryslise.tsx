import { createSlice } from '@reduxjs/toolkit'

  interface ICategoryState {
    records:{id:number,name:string , img:string , prefix:string}[],
    loading:{status:"idle" | "loading" | "succeeded" | "failed"},
    error:null | string
  }
const initialState = {
  records:[],
  loading:"idle",
  error:null
}
const Categoryslise = createSlice({
  name:"categories",
  initialState: [],
  reducers:{
    
  }

});

export default Categoryslise.reducer;