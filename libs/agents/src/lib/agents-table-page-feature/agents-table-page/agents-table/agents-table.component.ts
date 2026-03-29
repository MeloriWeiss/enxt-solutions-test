import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef, MatRow, MatRowDef,
  MatTable,
} from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { AgentDetails, AgentsService, AgentsSortNames } from '@et/data-access';
import { merge, startWith, switchMap, tap } from 'rxjs';
import { CdkDrag, CdkDragPlaceholder, CdkDragPreview, CdkDropList } from '@angular/cdk/drag-drop';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AgentsTableRowComponent } from './agents-table-row/agents-table-row.component';

@Component({
  selector: 'se-agents-table',
  imports: [
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatPaginator,
    MatProgressSpinner,
    MatSort,
    MatTable,
    MatHeaderCellDef,
    CdkDropList,
    CdkDrag,
    CdkDragPlaceholder,
    MatRow,
    MatRowDef,
    CdkDragPreview,
    AgentsTableRowComponent,
  ],
  templateUrl: './agents-table.component.html',
  styleUrl: './agents-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgentsTableComponent implements AfterViewInit {
  #cdr = inject(ChangeDetectorRef);
  #destroyRef = inject(DestroyRef);
  #agentsService = inject(AgentsService);

  displayedColumns: string[] = [
    'prefix',
    'serialNr',
    'origin',
    'destination',
    'actualWeight',
    'unit',
  ];

  data = signal<AgentDetails[]>([]);
  totalRecords = signal(0);

  isLoadingResults = signal(true);

  paginator = viewChild.required(MatPaginator);
  sort = viewChild.required(MatSort);

  ngAfterViewInit() {
    const sort = this.sort();
    const paginator = this.paginator();

    sort.sortChange.subscribe(() => (paginator.pageIndex = 0));

    merge(sort.sortChange, paginator.page)
      .pipe(
        startWith({}),
        switchMap(() => {
          this.isLoadingResults.set(true);

          return this.#agentsService.getAgents({
            sortOrder: sort.direction,
            sortName: sort.active as AgentsSortNames,
            pageNumber: paginator.pageIndex,
            pageSize: paginator.pageSize,
            from: '',
            until: '',
          });
        }),
        tap((data) => {
          this.isLoadingResults.set(false);

          this.data.set(data?.fwb_data ?? []);
          this.totalRecords.set(data?.totalRecords ?? 0);
        }),
        takeUntilDestroyed(this.#destroyRef),
      )
      .subscribe();
  }

  toggleIsOpened(row: AgentDetails) {
    row.expanded = !row.expanded;
    this.#cdr.markForCheck();
  }
}
