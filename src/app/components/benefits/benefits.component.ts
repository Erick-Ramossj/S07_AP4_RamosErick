import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-benefits',
  standalone: true,
  imports: [NgFor],
  templateUrl: './benefits.component.html',
  styleUrls: ['./benefits.component.scss']
})
export class BenefitsComponent {
  benefits = [
    { icon: '🎯', title: 'Sin Ads', desc: 'Escucha tu música sin interrupciones publicitarias en todo momento.' },
    { icon: '📲', title: 'Multidispositivo', desc: 'Accede desde tu celular, tablet, PC o smart TV sin problemas.' },
    { icon: '⬇️', title: 'Descarga Offline', desc: 'Descarga tus playlists favoritas y escúchalas sin internet.' },
    { icon: '🔊', title: 'Alta Calidad', desc: 'Audio en HD y Dolby Atmos para una experiencia inmersiva.' },
    { icon: '🤖', title: 'IA Personalizada', desc: 'Recomendaciones inteligentes basadas en tu gusto musical.' },
    { icon: '👥', title: 'Modo Familia', desc: 'Comparte la suscripción con hasta 6 personas de tu hogar.' },
  ];

  stats = [
    { value: '80M+', label: 'Canciones' },
    { value: '180+', label: 'Países' },
    { value: '400M', label: 'Usuarios' },
    { value: '4K+', label: 'Artistas exclusivos' },
  ];
}