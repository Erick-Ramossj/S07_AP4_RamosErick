import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [NgFor],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  footerCols = [
    { title: 'Producto', links: ['Características', 'Precios', 'Descargar', 'Novedades'] },
    { title: 'Compañía', links: ['Sobre nosotros', 'Blog', 'Empleos', 'Prensa'] },
    { title: 'Soporte', links: ['Centro de ayuda', 'Contacto', 'Privacidad', 'Términos'] },
  ];

  socials = ['𝕏', 'IG', 'YT', 'TK'];

  openSocial(s: string) {
    alert(`Abriendo ${s}...`);
  }
}