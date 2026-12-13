import { useState } from 'react'
import './App.css'
import Modal from './Modal.jsx'


const ProjectCard = ( {title}) => {

    return (
        <>
            <h1>
                {title}
            </h1>
            
        </>
    )

}

function newProject() {
    console.log("New project added")

}

const AddProject = () => {
    const [openModal, setOpenModal] = useState(false);

    return (
        <>
            <button id="open-modal-btn" onClick = { () => { 
                    setOpenModal(true); 
                    console.log(openModal) 
                }}>Add new project</button>
            
           {openModal && <Modal closeModal={setOpenModal}/>} {/*  confustion */}
           {console.log(openModal) }
        </>
    )

}



function App() {
    

    return (
        <div>
            <ProjectCard title="React" />
            <ProjectCard title="Homework"/>

            <AddProject></AddProject>
            
                
        </div>
    )


}


export default App
