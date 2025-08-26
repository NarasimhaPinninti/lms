import axios from "axios";
import { useEffect, useState } from "react";

export default function useGet(){
    const [data,setData] = useState();
    const [load,setLoad] = useState(true);
    const [error,setError] = useState();
    useEffect(()=>{
        axios.get("url").then((res)=>{
            if(res.status===200 && res.request.readyState===4){
                setData(res.data.products)
                setLoad(false)

            }

        }).catch((error)=>{
            setError(error)
        })
    })
    return {data,load,error}
}