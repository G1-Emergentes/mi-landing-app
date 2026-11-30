import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './team.component.html',
})
export class TeamComponent {
  // Photos live in public/images/team.
  readonly team = [
    { name: 'Mateo Cabanillas', photo: 'mateo_cabanillas.png' },
    { name: 'Renato Zegarra', photo: 'renato_zegarra.png' },
    { name: 'Loreley Sarmiento', photo: 'loreley_sarmiento.jpg' },
    { name: 'Antuanete Ortiz', photo: 'antuanete_ortiz.png' },
    { name: 'Italo Sanchez', photo: 'italo_sanchez.jpeg' },
  ];
}
