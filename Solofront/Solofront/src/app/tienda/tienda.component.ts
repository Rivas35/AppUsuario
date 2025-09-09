import { Component } from '@angular/core';
import { ITienda } from '../interfases/itienda';
import { TiendaService } from '../Services/tienda.service';
import { RouterLink } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

declare const Swal:any;

@Component({
  selector: 'app-tienda',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './tienda.component.html',
  styleUrl: './tienda.component.css'
})
export class TiendaComponent {
  lista_tienda$!: ITienda[];

  constructor(private tiendaServicio: TiendaService) {}

  ngOnInit() {
    this.cargaTabla();
  }
  cargaTabla() {
    this.tiendaServicio.todos().subscribe((tienda) => {
      this.lista_tienda$ = tienda;
    });
  }

  eliminarTienda(id: number) {
    Swal.fire({
      title: 'Tienda',
      text: 'Esta seguro que desea eliminar este registro?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#838688ff',
      confirmButtonText: 'Eliminar!!!!!!',
    }).then((result: any) => {
      if (result.isConfirmed) {
        this.tiendaServicio.eliminarTienda(id).subscribe((id) => {
          if (id > 0) {
            this.cargaTabla();
            Swal.fire(
              'Registro Eliminado!',
              'Gracias por confiar en nuestros servicios!.',
              'success'
            );
          }
        });
      }
    });
  }

  variables_sesion(id: number) {
    sessionStorage.setItem('id_tienda', id.toString());
  }
  eliminarvariable() {
    sessionStorage.removeItem('id_tienda');
  }
}
