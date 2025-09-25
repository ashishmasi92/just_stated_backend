import React, { useState } from "react";
import { IoIosStarOutline } from "react-icons/io";
import "./style.css"
// {<i class="fa-thin fa-star"></i>}

const StarRate = (length = 5) => {
    let [rate, setRate] = useState(0)
    let [hover, setHover] = useState(0)

    function handleClick(index) {

        setRate(index + 1)
    }

    function onhover(index) {

        setHover(index + 1)
    }

    function mouseLeave() {

        setHover(hover)

    }


    console.log(rate, hover)

    return (
        <>
            <div style={{ display: "flex" }}>
                {[...Array(5)].map((_, index) => {
                    return <div key={index}>
                        <IoIosStarOutline
                            className={index <= (hover || rate) ? "active" : "inactive"}
                            onClick={() => handleClick(index)}
                            onMouseOver={() => onhover(index)}
                            onMouseLeave={mouseLeave}
                        />
                    </div>
                })}
            </div>

        </>
    )

}

export default StarRate