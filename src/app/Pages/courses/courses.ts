import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ActivatedRoute, Router } from '@angular/router';
import { inject } from '@angular/core';

export interface Course {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
}

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses {
  
  private route = inject(ActivatedRoute);
  //router >>navigate to another page
  private router = inject(Router);
private Category = this.route.snapshot.queryParamMap.get('category') || '';

filterby(selectedCategory: string) {

this.Category = selectedCategory;
this.router.navigate(['/courses'], { queryParams: { category: selectedCategory } });
}

clearFilter() {
  this.Category = '';
  this.router.navigate(['/courses']);
}

get filteredCourses():Course[] {
  return this.courses.filter(course => !this.Category || course.category === this.Category);
 
}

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
