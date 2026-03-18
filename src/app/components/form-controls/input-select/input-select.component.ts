import { Component, forwardRef, Input } from '@angular/core';
import { AbstractControl, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-input-select',
  templateUrl: './input-select.component.html',
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => InputSelectComponent),
    multi: true
  }]
})
export class InputSelectComponent implements ControlValueAccessor {

  @Input() label: string = '';
  @Input() formControlName: string = '';
  @Input() options: string[] = [];

  control: AbstractControl = {} as AbstractControl;
  value = '';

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

  onChange = (v: any) => { };
  onTouched = () => { };

  writeValue(value: any) {
    this.value = value;
  }
  registerOnChange(fn: any) { this.onChange = fn; }
  registerOnTouched(fn: any) { this.onTouched = fn; }

  onSelectChange(event: any) {
    this.value = event.target.value;
    this.onChange(this.value);
    this.onTouched();
  }
}
