import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'TD-Form-Task-1-C';

  @ViewChild('stdForm') stdForm !: NgForm
  defaultGender: string = 'Male'

  constructor(
    private _matSnackBar : MatSnackBar

  ){}

  onAdd(){
    if(this.stdForm.invalid){
     this.stdForm.form.markAllAsTouched()
     return
    }else{
      this.stdForm.reset()
    console.log(this.stdForm);
       this._matSnackBar.open('The new student is registered successfully !!!', 'close',{
      duration : 3000,
      horizontalPosition : 'left',
      verticalPosition : 'top'
    })
    
  }
}

   genderArr = ['Male','Female','other']

   courseArr = [
    'Select Course',
  'HTML Fundamentals',
  'HTML Forms & Tables',
  'CSS Basics',
  'CSS Flexbox & Grid',
  'CSS Animations',
  'Angular Basics',
  'Angular Data Binding',
  'Angular Services & DI',
  'Angular Routing',
  'Angular RxJS & Forms'
];


}
