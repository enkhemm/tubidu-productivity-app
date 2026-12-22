import React from 'react';
import { Navigate, useNavigate } from 'react-router-dom';



function FocusPage() {
    const nav = useNavigate()


    // this is supposed to be an arrow function?? why i doon't getit why not function navigate() {}
    const navigate = () => {
        nav('/')
    }

    return(
        <div>
            <p>
                Timer..
            </p>
            <button onClick={navigate}>
                Return to Projects
            </button>
        </div>
    )
}

export default FocusPage;