import { Component } from '@angular/core';
import { FormService } from '../services/form.service';

@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class FormularioComponent {
  persona: any = {
    nombre: '',
    apellidoPaterno: '',
    apellidoMaterno: '',
    edad: null,
    fechaNacimiento: '',
    genero: '',
    cualidades: []
  };

  mensaje: string = '';
  confirmar: boolean = false;

  cualidades = ['Amable', 'Honesto', 'Responsable', 'Paciente', 'Generoso'];

  constructor(private formService: FormService) {}

  guardar() {
    //validaciones
    if (!this.persona.nombre || !this.persona.apellidoPaterno || !this.persona.apellidoMaterno || !this.persona.edad || !this.persona.fechaNacimiento || !this.persona.genero) {
      this.mensaje = 'Todos los campos son obligatorios.';
      return;
    }

    if (this.persona.cualidades.length < 2) {
      this.mensaje = 'Debes seleccionar al menos 2 cualidades.';
      return;
    }
    this.confirmar = true; //mostrara la confirmacion
  }

  confirmarEnvio() {
    this.formService.guardarFormulario(this.persona).subscribe({
      next: (res) => {
        this.mensaje = res.descripcion;
        this.confirmar = false;
      },
      error: () => {
        this.mensaje = 'Error al comunicar con el servidor.';
        this.confirmar = false;
      }
    });
  }

  cancelar() {
    this.persona = {
      nombre: '',
      apellidoPaterno: '',
      apellidoMaterno: '',
      edad: null,
      fechaNacimiento: '',
      genero: '',
      cualidades: []
    };
    this.mensaje = '';
    this.confirmar = false;
  }

  onCualidadChange(cualidad: string, event: any) {
    if(event.target.checked) {
      this.persona.cualidades.push(cualidad);
    }else {
      this.persona.cualidades = this.persona.cualidades.filter((c: string) => c !== cualidad);
    }
  }
}
