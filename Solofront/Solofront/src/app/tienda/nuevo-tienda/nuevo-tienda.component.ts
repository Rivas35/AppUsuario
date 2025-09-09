import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TiendaService } from '../../Services/tienda.service';

declare const Swal : any;
@Component({
  selector: 'app-nuevo-tienda',
  imports: [RouterLink, FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './nuevo-tienda.component.html',
  styleUrl: './nuevo-tienda.component.css'
})
export class NuevoTiendaComponent {
  tiendaforms: FormGroup = new FormGroup({});
  titulo_formulario = 'Registro de nuevo tienda';
  id: number = 0;
  Editar: boolean = false;
  constructor(
    private tiendaServicio: TiendaService,
    private navegacion: Router,
    private parametros: ActivatedRoute
  ) {
    this.tiendaforms = new FormGroup({
      nombres: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
      ]),
      direccion: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
      ]),
      telefono: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
      ]),
    });
    this.parametros.params.subscribe((parametros) => {
      if (parametros['parametro']) {
        //actualizar
        this.titulo_formulario = 'Actualizar datos de tienda';
        this.id = parametros['parametro'];
        this.Editar = true;
        this.tiendaServicio.unTienda(this.id).subscribe((tienda) => {
          this.tiendaforms.patchValue(tienda);
        });
      } else {
        //nuevo producto
        this.tiendaforms.reset();
      }
    });
  }

  ngOnInit() {}
  guardarTienda() {
    if (this.tiendaforms.invalid) {
      console.log('Formulario invalido');
      return;
    }
    Swal.fire({
      title: 'Desea guardar la informacion de la tienda?',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Guardar',
      denyButtonText: `Cancelar`,
      icon: 'question',
    }).then((result: any) => {
      if (result.isConfirmed) {
        if (this.Editar == true) {
          const proveedor = this.tiendaforms.value;
          proveedor.id = this.id;
          this.tiendaServicio
            .actualizarTienda(proveedor)
            .subscribe((proveedor) => {
              if (proveedor == null) {
                Swal.fire('proveedor', 'Error al guardar', 'error');
              }
              Swal.fire('proveedor', 'Se guardo con exito', 'success');
              this.tiendaforms.reset();
              this.navegacion.navigate(['/tienda']);
            });
        } else {
          const proveedor = this.tiendaforms.value;
          this.tiendaServicio
            .guardarTienda(proveedor)
            .subscribe((unproveedor) => {
              Swal.fire('Proveedor', 'Se guardo con exito', 'success');
              this.tiendaforms.reset();
              this.navegacion.navigate(['/tienda']);
            });
        }
      } else if (result.isDenied) {
        Swal.fire('Tienda', 'El usuario cancelo la operacion', 'success');
      }
    });
  }


}
