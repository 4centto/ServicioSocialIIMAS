import { Component, effect, input, signal } from '@angular/core';
import { Data } from '../../interfaces/data.interface';

@Component({
  selector: 'table-data',
  templateUrl: './table-data.component.html'
})
export class TableDataComponent {
  tableData = input.required<string>()
  newData = signal<string>("")

  formatData = effect(() => {
    let rawTable = this.tableData()
    let html = rawTable.replace(/class="[^"]*"/g, '');
    html = html.replace(
      /<table border="1" >/g,
      '<table class="table table-zebra table-compact w-full text-gray-800">'
    );
    html = html.replace(/<th>/g, '<th class="px-4 py-2 text-left font-semibold">');
    html = html.replace(/<td>/g, '<td class="px-4 py-2">');

    this.newData.set(html)
  })

}
