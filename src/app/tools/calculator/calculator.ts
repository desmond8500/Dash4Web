import { Component } from '@angular/core';

@Component({
  selector: 'app-calculator',
  imports: [],
  templateUrl: './calculator.html',
  styleUrl: './calculator.scss',
  host: {
    '(window:keydown.1)': 'getNumber(1)',
    '(window:keydown.2)': 'getNumber(2)',
    '(window:keydown.3)': 'getNumber(3)',
    '(window:keydown.4)': 'getNumber(4)',
    '(window:keydown.5)': 'getNumber(5)',
    '(window:keydown.6)': 'getNumber(6)',
    '(window:keydown.7)': 'getNumber(7)',
    '(window:keydown.8)': 'getNumber(8)',
    '(window:keydown.9)': 'getNumber(9)',
    '(window:keydown.0)': 'getNumber(0)',
    '(window:keydown.+)': 'setOperation("+")',
    '(window:keydown.-)': 'setOperation("-")',
    '(window:keydown.*)': 'setOperation("*")',
    '(window:keydown./)': 'setOperation("/")',
    '(window:keydown.Enter)': 'calculate()',
    '(window:keydown.keyEnter)': 'calculate()',
    '(window:keydown.Backspace)': 'clear()',
    '(window:keydown.keyComma)': 'addDecimal()',
  }
})
export class Calculator {
  result: number = 0;
  number1: number = 0;
  number2: number = 0;
  operation: string = '';

  calculate() {
    switch (this.operation) {
      case '+':
        this.result = this.number1 + this.number2;
        break;
      case '-':
        this.result = this.number1 - this.number2;
        break;
      case '*':
        this.result = this.number1 * this.number2;
        break;
      case '/':
        this.result = this.number1 / this.number2;
        break;
      case '/':
        this.result = this.number1 / this.number2;
        break;
    }
  }

  getNumber(num: number) {
    if (this.operation === '') {
      this.number1 = this.number1 * 10 + num;
    } else {
      this.number2 = this.number2 * 10 + num;
    }
  }

  setOperation(op: string) {
    if (this.operation !== '' && this.number2 !== 0) {
      this.calculate();
      this.number1 = this.result;
      this.number2 = 0;
    }
    this.operation = op;
  }

  clear() {
    this.result = 0;
    this.number1 = 0;
    this.number2 = 0;
    this.operation = '';
  }

  addDecimal() {
    if (this.operation === '') {
      this.number1 = parseFloat(this.number1.toString() + ',');
    } else {
      this.number2 = parseFloat(this.number2.toString() + ',');
    }
  }

}
