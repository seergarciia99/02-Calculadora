import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-imput',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-imput.component.html',
  styleUrl: './user-imput.component.css'
})
export class UserImputComponent {

  @Output() calculate = new EventEmitter<{
    initialInvestment: number;
    annualInvestment: number;
    expectedReturn: number;
    duration: number;
  }>()

  enteredInitialInvestment = '0';
  enteredAnnualInvestment = '0';
  enteredExpectedReturn = '5';
  enteredDuration = '10';

  onSubmit(){
   this.calculate.emit({
    initialInvestment: +this.enteredInitialInvestment,
    annualInvestment: +this.enteredAnnualInvestment,
    expectedReturn: +this.enteredExpectedReturn,
    duration: +this.enteredDuration,
   });

  }

}
