import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  CdkDrag,
  CdkDragDrop,
  CdkDragPlaceholder,
  CdkDropList,
} from '@angular/cdk/drag-drop';
import { AgentDetails } from '@et/data-access';

@Component({
  selector: 'se-agents-saved-cols',
  imports: [CdkDropList, CdkDrag, CdkDragPlaceholder],
  templateUrl: './agents-saved-cols.component.html',
  styleUrl: './agents-saved-cols.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgentsSavedColsComponent {
  data = signal<AgentDetails[]>([]);

  onDrop(event: CdkDragDrop<AgentDetails[]>) {
    if (event.previousContainer === event.container) return;

    const agent = event.item.data;

    const exists = this.data().some(
      (s) => s.fWB_Details.AWBID === agent.fWB_Details.AWBID,
    );

    if (exists) return;

    this.data.update((data) => [...data, agent]);
  }
}
