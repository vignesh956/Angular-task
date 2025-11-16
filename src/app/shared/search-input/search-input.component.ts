  import { Component, EventEmitter, Input, Output } from '@angular/core';
  import { FormsModule } from '@angular/forms';

  @Component({
    selector: 'app-search-input',
    imports: [FormsModule],
    templateUrl: './search-input.component.html',
    styleUrl: './search-input.component.scss'
  })
  export class SearchInputComponent {
    @Input() placeholder = 'Search';
    @Output() search = new EventEmitter<string>();

    searchText = '';

    onChange(event: any) {
      this.searchText = event.target.value;
      this.search.emit(event.target.value);
    }
  }
