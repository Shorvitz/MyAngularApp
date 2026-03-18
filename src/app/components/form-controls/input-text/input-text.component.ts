import { Component, forwardRef, Host, Input, OnInit } from '@angular/core';
import { AbstractControl, ControlContainer, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-input-text',
  templateUrl: './input-text.component.html',
  styleUrls: ['./input-text.component.scss'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => InputTextComponent),
    multi: true
  }]
})
export class InputTextComponent implements OnInit, ControlValueAccessor {

  @Input() label: string = '';
  @Input() formControlName: string = '';
  @Input() type: string = 'text';

  control: AbstractControl = {} as AbstractControl;
  value: any = '';

  constructor(@Host() private controlContainer: ControlContainer) { }

  ngOnInit() {
    this.control = this.controlContainer?.control?.get(this.formControlName) as AbstractControl;
  }

  hasRequiredField(control: AbstractControl): boolean {
    if (control.validator) {
      const validator = control.validator({} as AbstractControl);
      if (validator && validator['required']) {
        return true;
      }
    }
    return false;
  }

  get disabled(): boolean { return this.control?.disabled ?? false; }

  onChange = (value: any) => { };
  onTouched = () => { };

  writeValue(value: any) { this.value = value; }
  registerOnChange(fn: any) { this.onChange = fn; }
  registerOnTouched(fn: any) { this.onTouched = fn; }

  onInput(event: any) {
    this.value = event.target.value;
    this.onChange(this.value);
  }

}
