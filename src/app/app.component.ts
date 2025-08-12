import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {CountComponent} from './component/count/count.component';
import {HeaderComponent} from './component/header/header.component';
import {MainheaderComponent} from './component/mainheader/mainheader.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MainheaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'ngrx-demo';
}
