import { waitForDebugger } from "inspector";
import * as readline from "readline";

type individuo = {
    nombre: string,
    nacimiento: Date,
    estadoFamiliar: string,
    sueldo: number
}

class Prestamo{
    private rl: readline.Interface
    listaDatos: individuo[] = []

    constructor(){
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }  

    iniciar(): void{
        this.recolectarDatos()
    }

    recolectarDatos(): void{
        this.rl.question("Ingrese su nombre: ", (nombre: string)=>{

            this.rl.question("Ingrese su nacimiento (YYYY-MM-DD): ", (nacimiento: string)=>{
                let formato = /^\d{4}-\d{2}-\d{2}$/
                if (!formato.test(nacimiento)){
                    console.log("Formato incorrecto")
                    this.cerrar()
                }
                let fechaNacimiento = new Date(nacimiento)
                this.rl.question("Ingrese su estado familiar (soltero, casado, viudo): ", (estado: string)=>{
                    estado = estado.trim().toLowerCase()
                    let estadosValidos = ['soltero', 'casado', 'viudo']
                    if(!estadosValidos.includes(estado)){
                        console.log("Estado invalido")
                        this.cerrar()
                    }

                    this.rl.question("Ingrese su sueldo: ", (respuesta: string)=>{
                        let sueldo = Number(respuesta)
                        if (sueldo < 0){
                            console.log("Sueldo invalido")
                            this.cerrar()
                        }

                    this.listaDatos.push({
                        nombre: nombre,
                        nacimiento: fechaNacimiento,
                        estadoFamiliar: estado,
                        sueldo: sueldo
                    })

                    this.evaluarSituacion()
                    this.cerrar()
                    
                    })
                })
            })
        })
    }

    saberEdad(): number{
        let hoy = new Date()
        let fechaNacimiento = this.listaDatos[0]!.nacimiento
        let edad = hoy.getFullYear() - fechaNacimiento.getFullYear()
        let mes = hoy.getMonth() - fechaNacimiento.getMonth()

        if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())){
            edad --
        }
        return edad
    }

    evaluarSituacion(): void{
        let individuo = this.listaDatos[0]!
        let nombre = individuo.nombre
        let estadoFamiliar = individuo.estadoFamiliar
        let edad = this.saberEdad()
        let sueldo = individuo.sueldo

        let prestamoAprova = 0
        if (edad < 22){
            console.log("No tiene la edad suficiente para adquirir un prestamo.")
        }
        else if (sueldo < 399){
            console.log("Su sueldo no es suficiente para adquirir un prestamo.")
        }
        else if (estadoFamiliar != "casado"){
            prestamoAprova = 2500
            if (sueldo > 600 && edad > 29){
                prestamoAprova = 3500
                if (edad > 34 && estadoFamiliar == "viudo"){
                    prestamoAprova = 4000
                }
            }
            console.log(`${nombre}, ${estadoFamiliar} de ${edad} años con un sueldo de $${sueldo.toFixed(2)}`)
            console.log(`Se permite otorgar un prestamo de $${prestamoAprova.toFixed(2)}`) 
        }
        else if (sueldo > 449){
            prestamoAprova = 2000
            if (sueldo > 600 && edad > 31){
                prestamoAprova = 3000
            }
            console.log(`${nombre}, ${estadoFamiliar} de ${edad} años con un sueldo de $${sueldo.toFixed(2)}`)
            console.log(`Es candidato para un prestamo de $${prestamoAprova.toFixed(2)}`)
        }       
    }

    cerrar(): void{
        this.rl.close()
    }
    
}

let usuario = new Prestamo()
usuario.iniciar()
