import { Component, ViewChild } from '@angular/core';
import { DchildComponent } from '../dchild/dchild.component';

@Component({
  selector: 'app-dparent',
  standalone:true,
  imports:[DchildComponent],
  templateUrl: './dparent.component.html',
  styleUrls: ['./dparent.component.css']
})
export class DparentComponent {

    @ViewChild(DchildComponent) childdata!:DchildComponent;
      
   
    callChild()
     {
    this.childdata.showMessage();
  
      }
  }

