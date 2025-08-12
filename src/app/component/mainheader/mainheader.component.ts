import {ChangeDetectionStrategy, Component} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';

@Component({
  selector: 'app-mainheader',
  imports: [
    MatIconModule,
    MatButtonModule,
    MatToolbarModule,
    RouterLink
  ],
  templateUrl: './mainheader.component.html',
  styleUrl: './mainheader.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MainheaderComponent {
}
