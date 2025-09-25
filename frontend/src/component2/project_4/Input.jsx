import React, { useEffect, useState } from "react";
import useSearchBook from "./useSearchBook.js";


const Input = () => {
    let [query, setQuery] = useState("")
    let [page, setPage] = useState(1)
    console.log(query);

    useSearchBook(query)




  




    return (
        <>
            <div>
                <input type="text" onChange={(e) => {
                    setQuery(e.target.value)

                }} />

                <div>
                    <div>title</div>
                    <div>title</div>
                    <div>title</div>
                    <div>title</div>
                    <div>Loading...</div>
                    <div>Error...</div>
                </div>
            </div>
        </>
    )
}

export default Input