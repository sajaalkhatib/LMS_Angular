import { Component } from '@angular/core';
import { EnglishOnly } from '../../Shared/Directive/english-only';

@Component({
  imports: [EnglishOnly],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {}
