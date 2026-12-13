import { useState } from 'react'
import './App.css'
import './Modal.css'
// import Modal from './Modal.jsx'


function Modal({ closeModal }) {
    return (
        <div className='modalBackground'>
            <div className='modalContainer'>
                <button onClick={() => {closeModal(false)}}> X </button>
                <div className= 'title'> 
                    <h3>Add Project</h3>
                    <input placeholder='Add project name' required></input>

                </div>
                <div className= 'body'> 
                    <label for='input-description'> Add desciption to project: </label>
                    <input name='input-description'></input> <br/>
                    
                    <label for='input-target-hours'>Target Hours: </label>
                    <input id='input-target-hours' type='number' max={150} min={0}></input> <br></br>

                    <label for='importance-choices'>Importance: </label>
                    <select id="importance-choices">
                        <option value="">--Choose an option</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                        <option value="Critical">Critical</option>
                    </select>

                </div>
                <div className= 'footer'> 
                    <button onClick={ () => { closeModal(false); console.log("modal closed")} }>Cancel</button>
                    <button onClick={ () =>
                        newProject('test', 'test', 'low', '5')
                    } id="create-project-btn" >Create Project</button>
                </div>
            </div>
        </div>
    )
}

function newProject({inputTitle, inputDescription, inputPriority, inputTargetHours}) {
    <ProjectCard title='inputTitle' description='inputDescription' priority='inputPriority' targetHours='inputTargetHours'></ProjectCard>


    console.log("New project added")
}

const ProjectCard = ( {title, description, priority, targetHours}) => {

    return (
        <div className='project-card'>
            <h1>
                {title}
            </h1>
            <h2>
                {description}
            </h2>
            <h3>
                {priority}
            </h3>
            <h3>
                
                {targetHours}
            </h3>


            
        </div>
    )

}

function AddProjectButton () {
    const [openModal, setOpenModal] = useState(false);

    return (
        <>
            <button id="open-modal-btn" onClick = { () => { 
                    setOpenModal(true); 
                    console.log(openModal) 
                }}>Add new project</button>
            
           {openModal && <Modal closeModal={setOpenModal}/>} {/*  callback prop for child components to change state of parent */}
           {console.log(openModal) }
        </>
    )
}



function App() {
    

    return (
        <div>
            <AddProjectButton></AddProjectButton>
            <ProjectCard title="React" description="Prep interview stuff and build projects to learn cool stuuf, tutorials" priority="High" targetHours='10'/>
            <ProjectCard title="Homework" description="can't failt the quarter yet" priority='High' targetHours={9}/>

            
            
                
        </div>
    )


}


export default App
