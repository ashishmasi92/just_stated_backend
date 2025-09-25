import React, { useEffect, useState } from "react";



const Color = () => {
    let [typeColor, setTypeColor] = useState("hex")
    let [color, setColor] = useState("#000000")

    useEffect(() => {
        if (typeColor == "hex") {
            randomColorHex()
        }
        else if(typeColor== "rgb") {
            rgbColor()
        }

    }, [typeColor])

    function randomColorutility(length) {

        return Math.floor(Math.random() * length)
    }

    function randomColorHex() {
        let hex = "123456789ABCDEF"
        let str = ""
        for (let i = 0; i < 6; i++) {
            let random = Math.floor(Math.random() * hex.length)
            str += hex[random]
        }
        setColor("#" + str)




    }
    console.log(color)

    function rgbColor() {
        let r = randomColorutility(256)
        let g = randomColorutility(256)
        let b = randomColorutility(256)


        setColor(`rgb(${r},${g},${b})`)
    }




    return (
        <>

            <div style={{
                height: "100vh",
                width: "100vh",
                backgroundColor: color
            }} className="container">
                <button onClick={() => {
                    setTypeColor("hex")
                }}>HEX</button>
                <button onClick={() => setTypeColor("rgb")}>RGB</button>
                <button onClick={() => {
                    return typeColor == "hex" ? randomColorHex() : rgbColor()
                }}>Random color</button>


                <div>
                    {color}
                </div>
            </div>

        </>
    )

}

export default Color