import {
  ChangeDetectionStrategy,
  Component,
  input,
} from '@angular/core';

@Component({
  selector: 'se-agents-table-row',
  imports: [],
  templateUrl: './agents-table-row.component.html',
  styleUrl: './agents-table-row.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgentsTableRowComponent {
  row = input.required<unknown>();
}
