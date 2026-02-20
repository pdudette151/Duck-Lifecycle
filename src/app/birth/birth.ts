import { Component, inject } from '@angular/core';

interface Duck {
  name: string;
  color: string;
  age: number;
  swag: boolean;
  swimming: boolean;
}

@Component({
  selector: 'app-birth',
  imports: [],
  templateUrl: './birth.html',
  styleUrl: './birth.css',
})
export class Birth {
   constructor createDuck(name: string, color: string): Duck {
      return {
        name: name,
        color: color,
        age: 0,
        swag: true,
        swimming: false,
      };
    }
}
