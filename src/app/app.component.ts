import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {

  formularioContacto: FormGroup
  constructor ( private form: FormBuilder) {
    this.formularioContacto = this.form.group({
      cuit:['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
      certificado:[
        '', 
        [
          Validators.required,
        Validators.maxLength(10)
      ]
    ],
      // importe:['', Validators.required], 
      importe: [
        '',
        [
          Validators.required,
          Validators.pattern(/^\d{1,16}(\.\d{1,2})?$/) // Hasta 16 enteros y 2 decimales
        ]
      ],
      // periodo:['', Validators.required], 
      acto:['', 
        [ 
          Validators.maxLength(21),
          Validators.pattern(/^[A-Za-z0-9]{1,21}$/) // solo letras y números, máx 21
          ] 
      ]
    })
  }

 hasErrors(controlName: string, errorType: string)
 {
  return this.formularioContacto.get(controlName)?.hasError(errorType) && this.formularioContacto.get(controlName)?.touched
 }

 enviar(){
  console.log(this.formularioContacto)
 }
 
}

