import React, { useState } from "react";
import { type Estudiante } from "../types/Estudiantes";

type FormularioProps={
    agregarEstudiantes:(estudiante: Estudiante)=> void
}

function FormularioEstudiante({agregarEstudiantes}: FormularioProps ) {
    const[nombre, setNombre]= useState('')
    const[correo, setCorreo]= useState('')
    const[edad, setEdad]= useState('')
    const[curso, setCurso]= useState('')
    const[error, setError]= useState('')

    function manejarEnvio(e:React.FormEvent<HTMLFormElement>){
        e.preventDefault()
        if(nombre.trim().length<5){
            setError('El nombre no puede contener menos de 5 caracteres')
            return
        }
        if(!correo.includes('@')||!correo.includes('.')){
            setError('Formato incorrecto')
        return
        }
        if(Number(edad)<17){
            setError('Debe ser mayor de 17 años para ser alumno')
            return
        }
        if(curso.trim()==''){
            setError('Debe ingresar al menos un curso')
            return
        }

        const nuevoEstudiante:Estudiante={
            id: Date.now(),
            nombre: nombre.trim(),
            correo: correo.trim(),
            edad: Number(edad),
            curso:curso
        }
        agregarEstudiantes(nuevoEstudiante)
        setNombre('')
        setCorreo('')
        setEdad('')
        setCurso('')
        setError('')

    }
    return(
        <section className="targeta">
            <h2>Formulario de registro</h2>
            <form onSubmit={manejarEnvio}>
                <label> Nombre </label>
                <input type="text" value={nombre} onChange={(e)=>setNombre(e.target.value)} />
                <label> Correo </label>
                <input type="text" value={correo} onChange={(e)=>setCorreo(e.target.value)} />
                
                <label> Edad </label>
                <input type="number" value={edad} onChange={(e)=>setEdad(e.target.value)} />

                
                <label> Curso </label>
                <input value={curso} onChange={(e)=>setCurso(e.target.value)} />

            </form>


        </section>
    )


}