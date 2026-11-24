import {useState} from "react";

function Counter() {
    const [myNumber,setMyNumber] =  useState(0)

    function btnClicked(){
        console.log(myNumber)
        // alert(myNumber)
        setMyNumber(x => x+5)
    }
    return (
        <>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-sm-3">
                        <h2 className="text-info text-center">0</h2>
                        <button className="btn btn-success w-100" onClick={btnClicked}> Click To Count </button>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Counter;

