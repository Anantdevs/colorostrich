import { useEffect,useState } from "react";

export function useDebounce(value,ms=400){
    const [debounced,setDebounced]=useState(value);
    useEffect(()=>{
        const id=setTimeout(()=>setDebounced(value),ms);
        return ()=>clearTimeout(id);//clear up function
    },[value,ms]);
    return debounced;
}