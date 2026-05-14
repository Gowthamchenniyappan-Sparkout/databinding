import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

studentName = 'Gowtham';
college = 'Dr.NGP Institute of Technology';
age = 20;

time = new Date();

product = 'Laptop';
price = 55000;

//property binding

isDisabled = true;

imageurl = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqjc1RUo3tYD85Sa27WpbQ2z5FH_dCUXpkuw&s';

placeholder = 'Enter your name';

video = 500;

count = 0;

increase() {
  this.count++;
}

decrease(){
  this.count--;
}

showalert(){
  alert('hello buddy')
}

message = '';

show() {
  this.message = 'Mouse Entered';
}

}
