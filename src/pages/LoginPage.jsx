import React from 'react'
import {useState, useRef} from "react"
import { useForm } from 'react-hook-form';

export default function LoginPage() {
    //formulario con useForm
    let {register, handRegister,formState:{errors}} = useForm();

    //form no Control
    //let email = useRef();
    //let pass = useRef();
    
    function getData(e){
     e.preventDefault();//evita que se recargue la pagina
     //console.log( "Email: "+email.current.value+ ===> para solo envio
      //" Password: "+pass.current.value)
      console.log(
       "email: "+data.email+ "password: "+data.pass
      )
    }

    //form Control
    //let [email, setEmail] = useState("");
    //let [pass, setPass] = useState("");

    //mostrar datos en vivo
    //console.log("Email: "+email+"Password: "+pass);

  return (
    <div>
       <h1 className='text-center my-3'> LOGIN PAGE</h1>
       <form onSubmit={handleSubmit(getData)}{/*onSubmit={getData}*/} className='bg-secondary w-25 m-auto p-2 border rounded'>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
          <input {...register("email",{required: "el email es requerido"})}{/*value={email}*/} {/*onChange={(e)=>setEmail(e.target.value)}*/}
          type="email" className="form-control" />
          <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
          {errors.email && <p>{errors.email.menssage}</p>}
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
          <input {...register("pass",{
           required: "este campo es requerido",
           minLength:{
            value: 6,
            message: "Minimo debe tener 6 caracteres"
           }
          })}{/*value={pass}*/} {/*onChange={(e)=>setPass(e.target.value)}*/}
          type="password" className="form-control" />
          {errors.pass && <p style={{color:"red"}}>{errors.pass.message}</p>}
        </div>
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
    </div>
  )
}
