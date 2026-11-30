import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-b2b',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './b2b.component.html',
})
export class B2bComponent {
  readonly storeDocsUrl = environment.storeDocsUrl;
}
