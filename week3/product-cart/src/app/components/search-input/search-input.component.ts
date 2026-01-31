import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search-input.component.html',
  styleUrl: './search-input.component.scss'
})
export class SearchInputComponent {
  @Output() searchChange = new EventEmitter<string>();

  searchTerm: string = '';

  onSearchChange() {
    this.searchChange.emit(this.searchTerm);
  }
}
