import { Component } from '@angular/core';
import { CardCopyComponent } from './card-copy/card-copy.component';

@Component({
  selector: 'app-payments',
  standalone: true,
    imports: [
        CardCopyComponent
    ],
  templateUrl: './payments.component.html',
  styleUrl: './payments.component.scss'
})
export class PaymentsComponent {

}
