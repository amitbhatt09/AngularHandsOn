import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginComponent } from './login-component/login-component';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  count = signal(10);
  x = 20;

  updateValue(){
    this.x = 39;
  }

  // incre(){
  //   this.count += 1;
  // }
  // decre(){
  //   this.count -= 1;
  // }
  // reset(){
  //   this.count = 0;
  // } 

  // handleChange(val:string){
  //   if(val=='minus'){
  //     if(this.count >0){
  //       this.count -= 1;
  //     }
  //   }else if(val=='plus'){
  //     this.count += 1;
  //   }else{
  //     this.count=0;
  //   }
  // }

  // display = true;
  // toggleDiv = false;
  // show(){
  //   this.display = true;
  // }
  // hide(){
  //   this.display = false;
  // }
  // toggle(){
  //   this.display = !this.display;
  //   this.toggleDiv = !this.toggleDiv;
  // }

 
}
