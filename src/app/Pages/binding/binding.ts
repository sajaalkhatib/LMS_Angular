import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  imports: [FormsModule],
  selector: 'app-binding',
  styleUrl: './binding.css',
  templateUrl: './binding.html',
})


//Data Binding:
//1-one-way binding:data flows from component to view(Ts>>Html)
//2-two-way binding:data flows from component to view and view to component(Ts<>Html)
//3- one-way (view to component) binding: data flows from view to component(Html>>Ts) (event binding)


//common use Data Binding:
// 1- Displaying dynamic data in the template.
// 2- Updating the component state based on user input.
// 3- Responding to user interactions and events.
// 4- Synchronizing data between the component and the template.

export class Binding {
  StdName: string = 'saja';
  salary: number = 100;
  Email: string = "saja@gmail.com";
  course: string = 'angular';
  isDisabled: boolean = false;
  imgUrl: string = '/assets/img/logo/logo.svg';

  clickcount: number = 0;
  handleCount(){
    this.clickcount++;
  }

handleChange(value: any){
console.log(value);
// this.StdName = event.value;
if(value.length > 15){
alert('Name should not exceed 15 characters');
}
}

Clear(){
this.StdName = '';
this.salary = 0;
this.Email = '';
this.course = '';

 }
}
