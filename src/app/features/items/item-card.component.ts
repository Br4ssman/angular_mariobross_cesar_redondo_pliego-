import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card shadow mb-3">
      <img *ngIf="item.image" [src]="item.image" class="card-img-top">
      <div class="card-body text-center">
        <h5 class="card-title">{{ item.name }}</h5>
        <p class="card-text">{{ item.type }}</p>
        <button class="btn btn-danger btn-sm" (click)="onDelete()">
          Eliminar
        </button>
      </div>
    </div>
  `
})
export class ItemCardComponent {
  @Input() item: any;
  @Output() delete = new EventEmitter<void>();

  onDelete() {
    this.delete.emit();
  }
}