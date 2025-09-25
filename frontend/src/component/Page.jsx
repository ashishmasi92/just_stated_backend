import React from "react"
import Container from "./Container"
import Navbar from "./Nav"
import Hero from "./Hero"
export default function Home() {


    return <>

        <div className="layout">
            <Container>
                <Navbar />
          <Hero/>
            </Container>
        </div> 

    </>
}