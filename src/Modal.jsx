import React from 'react';
import './Modal.css'


function Modal({ closeModal }) {
    return (
        <div className='modalBackground'>
            <div className='modalContainer'>
                <button onClick={() => {closeModal(false)}}> X </button>
                <div className= 'title'> 
                    <h1>Add Project</h1>
                </div>
                <div className= 'body'> 
                    <p> Select all details yada yada yada </p>
                </div>
                <div className= 'footer'> 
                    <button onClick={ () => { closeModal(false); console.log("modal closed")} }>Cancel</button>
                    <button id="create-project-btn" >Create Project</button>
                </div>
            </div>
        </div>
    )
}

export default Modal