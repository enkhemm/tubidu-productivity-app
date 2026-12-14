import { useState, useRef } from 'react'
import './App.css'
import './Modal.css'
// import Modal from './Modal.jsx'


function Modal({ closeModal, addProject }) {


    function addInputs() {
        const name = document.getElementById('input-project-name');
        const desc = document.getElementById('input-description');
        const hours = document.getElementById('input-target-hours');
        const importance = document.getElementById('importance-choices');
        console.log(importance.value)
        // Keys must match what is in projects.map keys in App component!
        return { title: name.value, 
                description: desc.value,
                priority: importance.value,
                targetHours: hours.value,
            }
    }

    return (
        <div className='modalBackground'>
            <div className='modalContainer'>
                <button onClick={() => {closeModal(false)}}> X </button>
                <div className= 'title'> 
                    <h3>Add Project</h3>
                </div>

                <div className= 'body'> 

                    <label> Project Name:
                        <input id='input-project-name' placeholder='Add project name' required></input>
                    </label> 
                    <br></br>
                    <label> Add desciption:
                        <input id = 'input-description' ></input> 
                    </label><br/>
                    
                    <label>Target Hours: 
                        <input id= 'input-target-hours' type='number' max={150} min={0} defaultValue={5}></input> <br></br>
                    </label>
                    <label>Importance: 
                        <select id="importance-choices" >
                            <option value="">--Choose an option</option>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                            <option value="Critical">Critical</option>
                        </select>
                    </label>

               

                </div>
                <div className= 'footer'> 
                    <button onClick={ () => { closeModal(false); const name = document.getElementById('input-project-name'); console.log(name.value)} }>Cancel</button>
                    {/* <button onClick={ () =>
                        // addProject(prev.concat( [{title: "Three", description: "long text", priority: "low", time: "2"}] ))
                        // {addProject()}
                        addProject( [...prev,{title: "Three", description: "long text", priority: "low", time: "2"}] )

                    } id="create-project-btn" >Create Project</button> */}

                    <button onClick={ () => {
                            // const name = document.getElementById('input-project-name').value
                            // const formData = new FormData(form)
                            // newProjectInput = {title: }
                            
                            // const inp = addInputs()
                            // console.log(inp) try.. catch ..
                            addProject( (prev) => {
                                return [...prev, addInputs()]
                            })
                            closeModal(false)
                        }
                    } id="create-project-btn" >Create Project</button>

                </div>
            </div>
        </div>
    )
}

// function newProject({inputTitle, inputDescription, inputPriority, inputTargetHours}) {
//     <ProjectCard title='inputTitle' description='inputDescription' priority='inputPriority' targetHours='inputTargetHours'></ProjectCard>

//     console.log("New project added")
// }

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

function AddProjectButton ( {addProjects } ) {
    const [openModal, setOpenModal] = useState(false);
    

    return (
        <>

            <button id="open-modal-btn" onClick = { () => { 
                    setOpenModal(true); 
                    console.log(openModal) 
                }}>Add new project</button>
            
           {openModal && <Modal closeModal={ setOpenModal } addProject={addProjects} />} {/*  callback prop for child components to change state of parent */}
           {console.log(openModal) }
        </>
    )
}



function App() {
    // const test = [{title: "One", description: "long text", priority: "low", time: "2"}, 
    //             {title: "Two", time: "5"}];
    const [projects, setProjects] = useState([]);
   
    

    return (
        <div>
            <AddProjectButton addProjects={setProjects} ></AddProjectButton>
            {/* <ProjectCard title="React" description="Prep interview stuff and build projects to learn cool stuuf, tutorials" priority="High" targetHours='10'/>
            <ProjectCard title="Homework" description="can't failt the quarter yet" priority='High' targetHours={9}/> */}

            

            { projects.map( (project) => 
                <ProjectCard title={project.title} targetHours={project.targetHours} description={project.description} priority={project.priority}/>
            ) }
            

        </div>
    )
}


export default App
