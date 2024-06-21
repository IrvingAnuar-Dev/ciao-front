import { Component, OnInit } from '@angular/core';
import ApexCharts from 'apexcharts';
import { Chart } from './chart.mockup';
import { NotesService } from '../../_core/services/notes.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent implements OnInit {
  lastStudents: any[] = [ 1, 2, 3, 4, 5 ];
  notes: any[] = [ 1, 2, 3, 4, 5 ];

  constructor(private notesService: NotesService) {}

  ngOnInit(): void {
    if (document.getElementById('column-chart') && typeof ApexCharts !== 'undefined') {
      const chart = new ApexCharts(document.getElementById('column-chart'), Chart);
      chart.render();
    }

    this.notesService.getAll().subscribe({
      next: (response) => {
        console.log(response);
      },
    });
  }
}
