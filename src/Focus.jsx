import React, { useEffect, useState, useRef } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';


let focusTime =  5 //25.00 * 60
let shortBreakTime = 5.00 * 60
let longBreakTime = 15.00 * 60



function ModalSettings() {

}


// const Timer = (timerStarted) => {
//     const [timeRemaining, setTimeRemaining] = useState(focusTime);


//     return (
//         <h1>
//             {timeRemaining}
//         </h1>

//     )
    

// }

// function changeMode({newTime, setTimeRemaining}) {
//     console.log("change mode focus")
//     setTimeRemaining(newTime)
    
// }


function FocusPage() {
    const nav = useNavigate()

    const [timeRemaining, setTimeRemaining] = useState(focusTime);
    const [startTimer, setStartTimer] = useState(false)
    const [timerSettingsClicked, setTimerSettingsClicked] = useState(false);
    // const latestTime = useRef(timeRemaining). idk what this is needed for??

    useEffect(() => {
        if (!startTimer) {
            console.log("button paused")
            return
        }
        // it is clicked

        // console.log(`before ${timeRemaining}`)
        if (timeRemaining == 0) {
            setStartTimer(false)
            // timeRemaining=shortBreakTime
            // alert("Done")
            return
        }
        let id = setInterval(() => {
            // console.log(latestTime.current)
            setTimeRemaining((prev) => prev - 1 )
            // console.log(`after ${timeRemaining}`)
        }, 1000)
        // console.log("after setInt")

        return () => {
            clearInterval(id)
            // console.log("clearing")
        }
    }, [startTimer, timeRemaining])


    // this is supposed to be an arrow function?? why i doon't getit why not function navigate() {}
    const navigate = () => {
        nav('/')
    }

    return(
        <div>
            <button onClick={ () =>
                setTimeRemaining(focusTime)
            }>Focus</button>
            <button onClick={ () =>
                setTimeRemaining(shortBreakTime)
            }>Short Break</button>
            <button onClick={ () =>
                setTimeRemaining(longBreakTime)
            }>Long break</button>
            
            <button>Settings</button>

            {/* <Timer timerStarted={setStartTimer}/> */}
            <h1>
                {timeRemaining}
            </h1>
            
            <button onClick={navigate}>
                Return to Projects
            </button>
            <button onClick={
                    () => setStartTimer(!startTimer)
                    // start()
                }>{startTimer == true ? "Pause" : "Start"}
            </button>
        </div>
    )
}

export default FocusPage;