import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-jefe-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './jefe.html',
})
export class Jefe implements OnInit {

  constructor() { }

  ngOnInit(): void {
    
  }

}
