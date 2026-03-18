import { Component, forwardRef, Host, Input, OnInit } from '@angular/core';
import { AbstractControl, ControlContainer, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-textarea',
  templateUrl: './textarea.component.html',
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => TextareaComponent),
    multi: true
  }]
})
export class TextareaComponent implements OnInit, ControlValueAccessor {

  @Input() label: string = '';
  @Input() formControlName: string = '';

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