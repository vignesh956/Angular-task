import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
 @Input() products: any[] = [];

  @Output() details = new EventEmitter<number>();

  viewDetails(id: number) {
    this.details.emit(id);
  }
}
