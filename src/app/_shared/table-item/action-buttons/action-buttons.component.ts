import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output
} from '@angular/core';
import { ActionsButtons, TableButtonAction } from './TableButtonAction';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../../material.module';

@Component({
  selector: '[action-buttons]',
  templateUrl: './action-buttons.component.html',
  styleUrls: [ './action-buttons.component.scss' ],
  standalone: true,
  imports: [ CommonModule, MaterialModule ]
})
export class ActionButtonsComponent implements OnInit {
  @Input() value: string;
  @Input() index: number;
  @Input() actionsMenu: ActionsButtons[] = [];
  actionsMenuInternal: ActionsButtons[] = [];
  @Output() buttonAction: EventEmitter<TableButtonAction> = new EventEmitter<TableButtonAction>();

  constructor() { }

  ngOnInit(): void {
    this.actionsMenuInternal = this.actionsMenu;
  }

  onClickAction(event: any): void {
    this.buttonAction.emit({
      name: event,
      value: this.value,
      index: this.index
    });
  }

}
