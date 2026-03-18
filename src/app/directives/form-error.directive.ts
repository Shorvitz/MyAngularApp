import { Directive, Input, ElementRef, Renderer2, OnInit } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Directive({
    selector: '[appFormError]'
})
export class FormErrorDirective implements OnInit {

    @Input('appFormError') control!: AbstractControl;
    errorElement: HTMLElement = {} as HTMLElement;

    constructor(private el: ElementRef, private renderer: Renderer2) { }

    ngOnInit() {
        if (!this.control) return;
        this.control.statusChanges.subscribe((status) => {
            this.updateState(status);
        });
        // this.control.valueChanges.subscribe((status) => {
        //     this.updateState(status);
        // })
    }

    updateState(status:string) {
        this.removeErrorMsg();
        if (status === 'INVALID') {
            for (const propertyName in this.control.errors) {
                if (this.control.errors.hasOwnProperty(propertyName)) {
                    this.createErrorMsg(propertyName);
                }
            }
        }
    }

    createErrorMsg(propertyName: string) {
        const errorMessage = this.getErrorMessage(propertyName);
        if (!this.errorElement || !this.errorElement.id) {
            this.errorElement = this.renderer.createElement('div');
            const text = this.renderer.createText(errorMessage);
            this.renderer.appendChild(this.errorElement, text);
            this.renderer.addClass(this.errorElement, 'invalid-feedback');
            this.renderer.appendChild(this.el.nativeElement.parentElement, this.errorElement);
            this.renderer.addClass(this.el.nativeElement, 'is-invalid');
        }
    }

    removeErrorMsg() {
        const parent = this.el.nativeElement.parentElement;
        const existing = parent.querySelector('.invalid-feedback');
        if (existing) parent.removeChild(existing);
        this.renderer.removeClass(this.el.nativeElement, 'is-invalid');
    }

    private getErrorMessage(validatorName: string): string {
        const messages: any = {
            required: 'שדה חובה',
            pastDate: 'תאריך חייב להיות בעתיד'
        };
        const messages1: any = { ...messages };
        return messages1[validatorName] ?? 'ערך לא חוקי';
    }
}