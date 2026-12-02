import { Component } from '@angular/core';
import { NgClass, NgStyle } from '@angular/common';
export interface Course {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
}

@Component({
  selector: 'app-feature',
  imports: [NgClass, NgStyle],
  templateUrl: './feature.html',
  styleUrl: './feature.css',
})
export class Feature {
  courses: Course[] = [
    {
      id: 1,
      name: 'Angular Fundamentals',
      price: 100,
      category: 'FS',
      description: 'Learn the basics of Angular',
    },
    {
      id: 2,
      name: 'API',
      price: 150,
      category: 'FS',
      description: 'Master API programming',
    },
    {
      id: 3,
      name: 'API Testing',
      price: 100,
      category: 'QA',
      description: 'Master API testing',
    },
    {
      id: 4,
      name: 'Performance Testing',
      price: 80,
      category: 'QA',
      description: 'Master performance testing',
    },
  ];


  getCardClass(course: Course){
     return{
      'premium': course.price > 100,
      'discounted': course.price < 100
     }
  }

  getcardStyle(course: Course){
    return{
      'background-color': course.price>50 ?'#fff8e1' : '#e0f7fa',
       'border-left': course.price<100 ? '5px solid #ffca28' : '5px solid #00acc1',
    }
  }
}
