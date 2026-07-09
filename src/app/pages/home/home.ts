import { Component } from '@angular/core';
import { RouterLink  } from '@angular/router';
import { Footer } from '../../shared/footer/footer';
import { flatMap } from 'rxjs';
import { CommonModule } from '@angular/common';




@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ Footer , CommonModule ,RouterLink ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  scrollSlider(direction: number): void {
    const slider = document.getElementById('requestSlider');
    if(slider) {
      slider.scrollBy({
        left: direction * 340,
        behavior: 'smooth'    
      });
    }
  }

}