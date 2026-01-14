import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Validators } from '@angular/forms';
import { FormBuilder } from '@angular/forms';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
regForm: FormGroup;

constructor(private _fb:FormBuilder){

}

ngOnInit(){
  // this.regForm = new FormGroup({
  //   id: new FormControl('1'),
  //   fname: new FormControl(),
  //   lname: new FormControl(),
  //   username: new FormControl(),
  //   email: new FormControl(),
  //   password: new FormControl()
  // })


this.regForm =  this._fb.group({
  id:[1],
  fname:['', [Validators.required, Validators.minLength(5), Validators.maxLength(10), Validators.pattern('^[a-zA-Z ]*$')]],
  lname:['', [Validators.required, Validators.minLength(5), Validators.maxLength(10), Validators.pattern('^[a-zA-Z ]*$')]],
  username:['', [Validators.required, Validators.minLength(5), Validators.maxLength(10), Validators.pattern('^[a-zA-Z ]*$')]],
  email:['', [Validators.required, Validators.email]],
  password:['',],
})
}

register(){
  console.log(this.regForm.value);
  console.log(this.regForm.valid);

  console.log(this.regForm.get('fname').value);
  console.log(this.regForm.get('lname').value);
  console.log(this.regForm.get('username').value);
  console.log(this.regForm.get('email').value);
  console.log(this.regForm.get('password').value);

}

reset1(){
  this.regForm.reset();
}

reset2(){
  this.regForm.reset({
    fname:this.regForm.get('fname').value
  })
}


fillData(){
  // this.regForm.setValue({
  //   id:100,
  //   fname:'prince',
  //   lname:'yadav',
  //   username:'princey',
  //   email:'princey818@gmail.com',
  //   password:'123456'
  // })

   this.regForm.patchValue({
    id:100,
    fname:'prince',
    lname:'yadav',
    username:'princey',
    email:'princey818@gmail.com',
    password:''
  })
}


}
 