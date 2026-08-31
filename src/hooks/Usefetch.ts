import { useCallback, useEffect, useState } from "react";
import { request } from "../service/Request"; 
import { errorMessage } from "../service/Errors"; 

interface UseFetchState<T> {
    data: T | null,
    loading: boolean,
    error: string | null
};

export function useFetch<T>(path: string | null){
    const [ state, setState] = useState<UseFetchState<T>>({
        data: null,
        loading: !!path,
        error:null
    });

    const fetchData = useCallback(async () =>{
        if (!path) { 
            setState({ data: null, loading: false, error: null});
            return;
        }
   
        setState({ data: null, loading: false, error: null});

        try{
            const data = await request<T>(path)
            setState({data, loading:false, error: null})
        } catch (err) {
        setState({ data: null, loading: false, error: errorMessage(err)});
        }
    }, [path]);

    useEffect(() => {
        fetchData();
    }, [fetchData])

    return { ...state, refetch: fetchData}
    
}