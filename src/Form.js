import { useState } from 'react';
import Model from './Model';

export default function Form() {
    const [err,setErr] = useState(null)
    const [crc,setCrc] = useState(false)
    const [inp,setInp] = useState({
        name:"",
        phoneNumber:"",
        age:"",
        isEmpty: false,
        select:""
    });
    function clicked(eve) {
        eve.preventDefault()

        setCrc(true)

        setErr(null)

        if (inp.age > 100 || inp.age < 18) {
            setErr("The age is not allowed")
        }
        if (inp.phoneNumber.length > 12 || inp.phoneNumber.length < 10) {
            setErr("The Phone Number is not allowed")
        }
        
    }
    function handle() {
        if (crc) {
            setCrc(false)
        }
    }
    const dis = inp.name === "" || inp.age === "" || inp.phoneNumber === "" 

    return(
        <div onClick={handle}>
            <form style={{display:"flex",flexDirection:"column",gap:"10px"}}>
                <h1 style={{fontSize:"30px"}}>Requesting A Loan</h1>
                <hr style={{width:"100%"}}></hr>

                <label>Name:</label>
                <input value={inp.name} onChange={(e) => {
                    setInp({...inp,name:e.target.value})
                }} className='in' style={{width:"50%", margin:"0 auto",outline:"none"}}></input>

                <label>Phone Number:</label>
                <input value={inp.phoneNumber} onChange={(e) => {
                    setInp({...inp, phoneNumber: e.target.value})
                }} className='in' type='tel' style={{width:"50%", margin:"0 auto",outline:"none"}}></input>

                <label>Age:</label>
                <input value={inp.age} onChange={(e) => {
                    setInp({...inp, age: e.target.value})
                }} className='in' style={{width:"50%", margin:"0 auto",outline:"none" }}></input>

                <label>Are You An Employee?</label>
                <input checked={inp.isEmpty} onChange={(e)=>{
                    setInp({...inp, isEmpty: e.target.checked})
                }} type='checkBox'style={{width:"25px",height:"25px", margin:"auto"}} ></input>

                <label>Salary</label>
                <select value={inp.select} onChange={(e)=>{
                    setInp({...inp,select:e.target.value})
                }} style={{padding:"10px"}}>
                    <option>Less Than 500$</option>
                    <option>Between 500$ And 2000$</option>
                    <option>Above 2000$</option>
                </select>

                <button disabled={dis} onClick={clicked} className={dis ? "btn" : "" }  style={{cursor:"pointer",width:"80px" ,height:"50px",borderRadius:"12px",backgroundColor:"rgb(161 , 29 , 84)",color:"white",fontWeight:"bold",margin:"10px auto 0"}}>Submit</button>
            </form>
            <Model isError={err} isVisible={crc}/>
        </div>
    )
}