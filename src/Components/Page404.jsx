import React from "react";
import { Link } from "react-router-dom";
function Page404(){

    return(
        <div>
            <h1>Page404</h1>
            <p>This page is not found</p>
            <Link to="/">Go To Home Page</Link>
        </div>
    )
}
export default Page404;