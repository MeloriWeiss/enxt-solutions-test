import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { AgentsTableComponent } from './agents-table/agents-table.component';
import { AgentsSavedColsComponent } from './agents-saved-cols/agents-saved-cols.component';

@Component({
  selector: 'se-agents-table-page',
  imports: [MatTableModule, AgentsTableComponent, AgentsSavedColsComponent],
  templateUrl: './agents-table-page.component.html',
  styleUrl: './agents-table-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgentsTablePageComponent {}
