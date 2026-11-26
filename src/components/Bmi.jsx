import {useState} from "react";

export function Bmi(){

    const [weight,setWeight] =  useState(0)
    const [height,setHeight] =  useState(0)
    const [result,setResult] =  useState(0)
    const [category,setCategory] =  useState('')
    const [isDanger,setDanger] =  useState(false)



    function handleWeightChange(e){
        setWeight(e.target.value)
    }

    function handleHeightChange(e){
        setHeight(e.target.value)
    }

    function handleSubmit(e){
        e.preventDefault()
        let bmi= weight/height**2
        bmi = Math.round(bmi*100)/100
        setResult(bmi)
        if(bmi<18.5){
            setCategory('Underweight')
            setIsDanger(true)
        }
        else if (bmi>=18.5 && bmi<24.9){
            setCategory('Normal Weight')
            setIsDanger(false)
        }
        else if (bmi>=25 && bmi<29){
            setCategory('OverWeight')
            setIsDanger(true)
        }
        else if (bmi>=30 && bmi<34.9){
            setCategory('Obesity 1')
            setIsDanger(true)
        }
        else if (bmi>=35 && bmi<39.9){
            setCategory('Obesity 2')
            setIsDanger(true)
        }
        else{
            setCategory('Obesity 3')
            setIsDanger(true)
        }
    }

    let color = isDanger ? 'text-danger' : 'text-success'

    let user = {name: "Manil", email:"manil@gmail.com"}

    let display = user ? <p>{user.name}</p> : <p> Guest </p>

    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-sm-8 col-md-6 border mt-5 p-4">
                    <h2> BMI Calculator</h2>
                    {display}
                    <form onSubmit={handleSubmit}>
                        <input type="number" step="0.1" onChange={handleWeightChange}  className="form-control mb-3" placeholder="Enter Weight" />
                        <input type="number" step="0.01" onChange={handleHeightChange} className="form-control mb-3" placeholder="Enter Height" />
                        <button className="btn btn-warning w-100"> Calculate </button>
                    </form>
                    <p className="text-center">Weight {weight} kg and Height {height}m</p>
                    <h3 className={`text-center ${color}`}>{result} {category}</h3>


                </div>
            </div>
        </div>
    )
}