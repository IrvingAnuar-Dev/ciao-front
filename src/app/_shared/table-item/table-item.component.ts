import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../material.module';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort, Sort } from '@angular/material/sort';
import { SelectionModel } from '@angular/cdk/collections';
import { Table } from '../../_core/utils/Table';
import { MatTableDataSource } from '@angular/material/table';
import { ActionButtonsComponent } from './action-buttons/action-buttons.component';

export interface TableColumn {
  caption: string; // column name
  tooltip?: string; // tooltip name
  icon?: string; // icon name
  pipe?: string; // icon name
  field: string; // name of key of the actual data in this column
  position?: 'right' | 'left'; // should it be right-aligned or left-aligned?
}

@Component({
  selector: 'app-table-item',
  standalone: true,
  imports: [
    CommonModule, MaterialModule, ActionButtonsComponent,
  ],
  templateUrl: './table-item.component.html',
  styleUrl: './table-item.component.scss'
})
export class TableItemComponent  implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  @Output() selectItem: EventEmitter<any> = new EventEmitter();
  @Output() action: EventEmitter<any> = new EventEmitter<any>();

  selection: SelectionModel<any> = new SelectionModel<any>(true, []);

  @Input({ required: true }) columns: TableColumn[] = [];
  @Input() actionsMenu: any[] = [];
  @Input() filter: boolean = false;
  @Input() checkbox: boolean = false;

  displayedColumns: string[] = [];
  dataSource: MatTableDataSource<any> = new MatTableDataSource([]);
  dataInitTable: any[] = [];
  clickedRows: Set<any> = new Set<any>();

  @Input({ required: true }) set tableData(data: any[]) {
    this.setDataSource(data);
  }

  ngOnInit(): void {
    this.buildColumns();
  }

  onTableAction(event): void {
    this.action.emit({ element: event.value, index: event.index, action: event.name });
  }

  selectRow(element: unknown, index, dbClick: boolean = false, contextMenu: boolean = false): void {
    const someSelect = this.columns.some(value => value.caption === 'select');
    if (someSelect) { this.selection.toggle(element); }
    this.clickedRows.clear();
    this.clickedRows.add(index);
    this.selectItem.emit({ element: element, index: index, dbClick: dbClick, contextMenu: contextMenu });
  }

  buildColumns(data: TableColumn[] = []): void {
    if (data.length) {
      this.displayedColumns = data.map((tableColumn: TableColumn) => tableColumn.caption);
    } else if (data.length == 0)
      this.displayedColumns = this.columns.map((tableColumn: TableColumn) => tableColumn.caption);

    if (this.actionsMenu.length !== 0) {
      this.displayedColumns.push('action');
    }

  }

  setDataSource(data: any[]): void {
    this.dataInitTable = data;
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event): void {
    const filterValue = ( event.target as HTMLInputElement ).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  deleteItem(idItem): void {
    Table.removeItemFromTable(this.dataSource, idItem);
    // this.clickedRows.clear();
  }

  addItem(item): void {
    Table.tableAddItem(this.dataSource, item);
  }

  updateItem(item): void {
    Table.updateRow(this.dataSource, item);
  }

  sortTable(sortParameters: Sort) {
    sortParameters.active = this.columns.find(column => column.caption === sortParameters.active).field;

    const keyName = sortParameters.active;

    if (sortParameters.direction === 'asc') {
      this.dataInitTable = this.dataInitTable.sort((a: any, b: any) => a[keyName]?.toString().localeCompare(b[keyName]));
    } else if (sortParameters.direction === 'desc') {
      this.dataInitTable = this.dataInitTable.sort((a: any, b: any) => b[keyName]?.toString().localeCompare(a[keyName]));
    } else {
      return []; // o algún otro valor predeterminado según sea necesario
    }

    return this.dataInitTable;
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
}
