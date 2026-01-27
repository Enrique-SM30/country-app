import { Component, effect, input, linkedSignal, output, signal } from '@angular/core';

@Component({
  selector: 'country-search-input',
  standalone: true,
  imports: [],
  templateUrl: './search-input.component.html'
})
export class SearchInputComponent {

  placeholder = input('Buscar');
  searchValue = output<string>();

  inputValue = linkedSignal<string>(() => this.initialValue());
  debounceTime = input(500);

  initialValue = input<string>('');
  debounceEffect = effect((onCleanup) => {
    const value = this.inputValue();

    const timeout = setTimeout(() => {
      this.searchValue.emit(value);
    }, this.debounceTime());

    onCleanup(() => {
      clearTimeout(timeout);
    })
  })

}
