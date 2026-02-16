import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
    selector: 'app-register',
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.css']
})
export class RegisterComponent {
    reactRegisterUrl: SafeResourceUrl;

    constructor(private sanitizer: DomSanitizer) {
        this.reactRegisterUrl = this.sanitizer.bypassSecurityTrustResourceUrl('http://localhost:3000/register');
    }
}
