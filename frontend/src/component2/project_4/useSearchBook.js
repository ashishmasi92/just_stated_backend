import React, { useEffect } from "react";
import axios from 'axios';




const useSearchBook = (q, page) => {

    useEffect(() => {
        let cancel

        axios.get("https://openlibrary.org/search.json", {
            params: {
                q,
                page
            },
            cancelToken: new axios.CancelToken((c) => cancel = c)


        }).then((res) => {
            console.log(res);

        })
            .catch((err) => {
                if (axios.isCancel(err)) return
                console.log(err);
            })


            return () => cancel()

    }, [q, page])



    return null


}


export default useSearchBook