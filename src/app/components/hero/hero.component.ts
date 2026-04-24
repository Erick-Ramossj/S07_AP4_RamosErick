import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [NgFor],          // ← importa NgFor aquí
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  bars = [30, 55, 40, 70, 45, 80, 35, 60, 50, 75, 38, 65];
  onStart() { alert('¡Registrándote en SoundWave!'); }
  onDemo() { alert('Demo en reproducción 🎵'); }
}