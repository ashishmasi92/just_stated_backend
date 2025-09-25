import React, { useState } from "react";
import data from "./data.js";
import "../style.css"


const Index = () => {
    let [selected, setSelected] = useState(null)
    let [flag, setFlag] = useState(false)
    let [arr, setArr] = useState([])

    function handleSigleSelection(id) {

        setSelected(selected === id ? null : id)

    }

    console.log(arr, flag);


    function handleMore(id) {
        let x = [...arr]
        let checkExist = x.indexOf(id)


        if (checkExist == -1) {
            x.push(id)

        }
        else {
            x.splice(checkExist, 1)
        }

        setArr(x)

    }



    return <div className="wrapper">

        <button onClick={() => {
            setFlag(() => !flag)
        }}>multi selection </button>
        <div className="accordian">

            {data.map((v) => {
                return <div className="item">
                    <div onClick={() => flag ? handleMore(v.id) : handleSigleSelection(v.id)} className="title">
                        <h3>{v.question}</h3>
                        <span>+</span>

                    </div>
                    {selected === v.id || arr.includes(v.id) ? (
                        <div className="content">
                            {v.answer}
                        </div>
                    ) : null}

                </div>
            })}
        </div>


    </div>


}

export default Index