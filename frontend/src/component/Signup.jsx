import React from "react";


const Signup = () => {


    return (
        <>
            <div className="w-full min-h-screen relative flex justify-center ">
                <h1>Scatch</h1>
                <div className="bg-zinc-400 min-w-7/12  min-h-screen flex items-center justify-center">

                    <div>
                        <h2>Welcome to Scatch</h2>
                        <p>create your account</p>
                        <div className="form">

                            <form>
                                <div className="form-group">
                                    <label htmlFor="fullName">
                                        <input type="text" name="fullName"
                                            placeholder="FullName"
                                        />
                                    </label>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email" className="w-full">
                                        <input type="email" name="Email" placeholder="Email" className="w-full" />
                                    </label>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="password">
                                        <input type="text" name="password"
                                            placeholder="Password" />
                                    </label>
                                </div>

                                <div className="form-group">
                                    <input type="button" value="Create Account" className=" w-9/12 border-2 h-1/2" />

                                </div>
                            </form>

                        </div>
                    </div>
                </div>

            </div>
        </>
    )

}

export default Signup