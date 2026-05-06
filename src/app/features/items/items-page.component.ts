import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemCardComponent } from './item-card.component';
import { NewItemComponent } from './new-item.component';
import { ItemsService } from '../../core/services/items.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-items-page',
  standalone: true,
  imports: [CommonModule, ItemCardComponent, NewItemComponent],
  templateUrl: './items-page.component.html'
})
export class ItemsPageComponent implements OnInit {

  items$!: Observable<any[]>;
  showModal = false;

  constructor(private itemsService: ItemsService) {}

  ngOnInit(): void {
    this.items$ = this.itemsService.items$;
  }

  remove(index: number) {
    this.itemsService.remove(index);
  }
}