import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  submitted = false;
  subjects = ['Soporte técnico', 'Facturación', 'Sugerencias', 'Prensa', 'Otro'];

  form = {
    name: '',
    email: '',
    subject: 'Soporte técnico',
    message: ''
  };

  onSubmit(event: Event) {
    event.preventDefault();
    if (this.form.name && this.form.email) {
      this.submitted = true;
      this.form = { name: '', email: '', subject: 'Soporte técnico', message: '' };
      setTimeout(() => this.submitted = false, 4000);
    }
  }
}