import { Component, EventEmitter, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-top-nav',
  templateUrl: './top-nav.html',
  styleUrl: './top-nav.scss',
})
export class TopNav {
  @Output() readonly searchChange = new EventEmitter<string>();
  protected searchQuery = '';

  protected updateSearchQuery(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.searchQuery = event.target.value;
    }
  }

  protected submitSearch(event: Event): void {
    event.preventDefault();
    this.searchChange.emit(this.searchQuery.trim());
  }
}
