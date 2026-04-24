import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-content',
  standalone: true,
  imports: [NgFor],
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.scss']
})
export class ContentComponent {
  categories = ['Todos', 'Pop', 'Rock', 'Electrónica', 'Hip-Hop', 'Jazz'];
  selectedCategory = 'Todos';

  items = [
    { name: 'Midnight Pulse', artist: 'Neon Dreams', genre: 'Electrónica', emoji: '⚡' },
    { name: 'Golden Hour', artist: 'Aria Sol', genre: 'Pop', emoji: '🌅' },
    { name: 'Raw Steel', artist: 'The Hammers', genre: 'Rock', emoji: '🎸' },
    { name: 'City Flow', artist: 'MC Urban', genre: 'Hip-Hop', emoji: '🏙️' },
    { name: 'Blue Note', artist: 'Miles & Co.', genre: 'Jazz', emoji: '🎷' },
    { name: 'Synthwave 99', artist: 'RetroBot', genre: 'Electrónica', emoji: '🤖' },
    { name: 'Summer Haze', artist: 'Lumi Stars', genre: 'Pop', emoji: '☀️' },
    { name: 'Grunge Revival', artist: 'Static Noise', genre: 'Rock', emoji: '🔊' },
  ];

  get filteredItems() {
    if (this.selectedCategory === 'Todos') return this.items;
    return this.items.filter(i => i.genre === this.selectedCategory);
  }

  selectCategory(cat: string) {
    this.selectedCategory = cat;
  }

  playItem(item: any) {
    alert(`▶ Reproduciendo: ${item.name} — ${item.artist}`);
  }
}