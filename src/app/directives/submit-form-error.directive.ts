import { Directive, Input, HostListener } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Directive({
    selector: '[scrollToFirstError]'
})
export class ScrollToFirstErrorDirective {

    @Input() formGroup: any;

    @HostListener('submit', ['$event'])
    onSubmit(event: Event) {
        event.preventDefault();
        if (!this.formGroup.valid) {
            this.markAllFormFields(this.formGroup);
            const formControlInvalid = document?.getElementsByClassName('is-invalid');
            if (formControlInvalid.length > 0) {
                const item = formControlInvalid[0] as HTMLElement;
                this.scrollToElement(item);
            }
        }
    }

    scrollToElement(element: HTMLElement | null) {
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    markAllFormFields(formGroup: FormGroup) {
        Object.keys(formGroup.controls).forEach(field => {
            const control = formGroup.get(field);
            if (!control?.value && control?.errors) {
                control.markAllAsTouched();
                control.updateValueAndValidity();
            }
        });
    }
}

