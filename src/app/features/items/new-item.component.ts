import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { ItemsService } from '../../core/services/items.service';

@Component({
  selector: 'app-new-item',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="modal-backdrop fade show"></div>

    <div class="modal d-block">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Añadir Personaje</h5>
            <button class="btn-close" (click)="close.emit()"></button>
          </div>

          <form [formGroup]="form" (ngSubmit)="submit()">
            <div class="modal-body">
              <input class="form-control mb-2" formControlName="name" placeholder="Nombre">
              <input class="form-control mb-2" formControlName="type" placeholder="Tipo">
              <input class="form-control mb-2" formControlName="image" placeholder="URL imagen">
            </div>

            <div class="modal-footer">
              <button class="btn btn-secondary" type="button" (click)="close.emit()">Cancelar</button>
              <button class="btn btn-primary" type="submit">Guardar</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class NewItemComponent {

  @Output() close = new EventEmitter<void>();

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private itemsService: ItemsService
  ) {
    this.form = this.fb.group({
      name: [''],
      type: [''],
      image: ['']
    });
  }

  submit() {
    this.itemsService.add(this.form.value);
    this.close.emit();
  }
}