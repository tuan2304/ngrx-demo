import {ChangeDetectionStrategy, Component} from '@angular/core';
import {ReactiveFormsModule, FormBuilder, FormControl} from '@angular/forms';

@Component({
  selector: 'app-caculator',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './caculator.component.html',
  styleUrl: './caculator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CaculatorComponent {
  display = new FormControl('0');

  private current = '0';
  private previous = '';
  private operator = '';
  private justCalculated = false;

  constructor(private fb: FormBuilder) {
  }


  pressDigit(d: string) {
    if (this.justCalculated) {

      this.current = d === '0' ? '0' : d;
      this.justCalculated = false;
    } else if (this.current === '0') {

      this.current = d;
    } else {
      this.current = this.current + d;
    }
    this.updateDisplay();
  }


  pressDot() {
    if (this.justCalculated) {
      this.current = '0.';
      this.justCalculated = false;
    } else if (!this.current.includes('.')) {
      this.current = this.current + '.';
    }
    this.updateDisplay();
  }


  pressOperator(op: string) {
    if (this.operator && !this.justCalculated) {

      this.compute();
    } else {
      this.previous = this.current;
    }
    this.operator = op;
    this.current = '0';
    this.justCalculated = false;
    this.updateDisplay();
  }


  pressEqual() {
    if (!this.operator) return;
    this.compute();
    this.operator = '';
    this.previous = '';
    this.justCalculated = true;
    this.updateDisplay();
  }


  private compute() {
    const a = parseFloat(this.previous || '0');
    const b = parseFloat(this.current || '0');
    let res = 0;
    switch (this.operator) {
      case '+':
        res = a + b;
        break;
      case '-':
        res = a - b;
        break;
      case '*':
        res = a * b;
        break;
      case '/':
        res = b === 0 ? NaN : a / b;
        break;
      default:
        res = b;
    }

    this.current = Number.isFinite(res) ? (Number.isInteger(res) ? String(res) : String(res)) : 'Error';
  }


  clearAll() {
    this.current = '0';
    this.previous = '';
    this.operator = '';
    this.justCalculated = false;
    this.updateDisplay();
  }

  backspace() {
    if (this.justCalculated) {
      this.clearAll();
      return;
    }
    if (this.current.length <= 1 || (this.current.length === 2 && this.current.startsWith('-'))) {
      this.current = '0';
    } else {
      this.current = this.current.slice(0, -1);
    }
    this.updateDisplay();
  }

  toggleSign() {
    if (this.current === '0') return;
    this.current = this.current.startsWith('-') ? this.current.slice(1) : '-' + this.current;
    this.updateDisplay();
  }

  percent() {
    const val = parseFloat(this.current);
    this.current = String(val / 100);
    this.updateDisplay();
  }

  private updateDisplay() {
    this.display.setValue(this.current);
  }
}

