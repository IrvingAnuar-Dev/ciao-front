import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'toggle-theme',
  templateUrl: './theme-toggle.component.html',
  styleUrls: [ './theme-toggle.component.scss' ],
  standalone: true
})
export class ThemeToggleComponent implements OnInit {
  public darkMode: boolean = false;
  elementBody: HTMLElement = document.querySelector('#appBody');
  darkClassName: string = 'dark-theme';

  ngOnInit(): void {
    const html = document.querySelector('html');
    const isLightOrAuto = localStorage.getItem('hs_theme') === 'light' || (localStorage.getItem('hs_theme') === 'auto' && !window.matchMedia('(prefers-color-scheme: dark)').matches);
    const isDarkOrAuto = localStorage.getItem('hs_theme') === 'dark' || (localStorage.getItem('hs_theme') === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    if (isLightOrAuto && html.classList.contains('dark')) html.classList.remove('dark');
    else if (isDarkOrAuto && html.classList.contains('light')) html.classList.remove('light');
    else if (isDarkOrAuto && !html.classList.contains('dark')) html.classList.add('dark');
    else if (isLightOrAuto && !html.classList.contains('light')) html.classList.add('light');

    const theme: string = sessionStorage.getItem('theme');
    const nightToggle = document.querySelector('.night');
    const dayToggle = document.querySelector('.day');

    if (theme === this.darkClassName) {
      this.darkMode = true;

      this.elementBody.classList.add(this.darkClassName);
      sessionStorage.setItem('theme', this.darkClassName);
      nightToggle?.classList.remove('hidden');
      return dayToggle?.classList.add('hidden');
    }
  }

  public setTheme(): void {
    this.darkMode = !this.darkMode;
    const nightToggle = document.querySelector('.night');
    const dayToggle = document.querySelector('.day');

    if (this.darkMode) {
      this.elementBody.classList.add(this.darkClassName);
      sessionStorage.setItem('theme', this.darkClassName);
      nightToggle.classList.remove('hidden');
      return dayToggle?.classList.add('hidden');
    }

    this.elementBody.classList.remove(this.darkClassName);
    sessionStorage.setItem('theme', 'light-theme');
    dayToggle?.classList.remove('hidden');
    return nightToggle?.classList.add('hidden');
  }

}
