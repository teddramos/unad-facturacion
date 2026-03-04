import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-icon',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './icons.component.html'
})
export class IconComponent {
  @Input() name = 'circle';
  @Input() size: number = 18;
  @Input() strokeWidth: number = 2;
}
