import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-courses-details',
  styleUrl: './courses-details.css',
  templateUrl: './courses-details.html',
})
export class CoursesDetails {

    private route = inject(ActivatedRoute);

    //Snapshot method to get the course ID from the route parameters>>read id 
    courseId=this.route.snapshot.paramMap.get('id');
  

}
