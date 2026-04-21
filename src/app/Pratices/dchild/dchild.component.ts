import { Component } from '@angular/core';

@Component({
  selector: 'app-dchild',
  standalone:true,
  templateUrl: './dchild.component.html',
  styleUrls: ['./dchild.component.css']
})
export class DchildComponent {
 message = "Hello from Child";
   showMessage() {
    console.log(this.message);
  }
  
}
