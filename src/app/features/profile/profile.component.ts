import { Component, OnInit, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
    selector: 'app-profile',
    templateUrl: './profile.component.html',
    styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit, AfterViewInit {
    user: any = null;
    reactAppUrl: SafeResourceUrl;
    @ViewChild('reactIframe') reactIframe!: ElementRef;

    constructor(
        private authService: AuthService,
        private router: Router,
        private sanitizer: DomSanitizer
    ) {
        this.reactAppUrl = this.sanitizer.bypassSecurityTrustResourceUrl('http://localhost:3000/profile');
    }

    ngOnInit(): void {
        if (!this.authService.isLoggedIn()) {
            this.router.navigate(['/login']);
            return;
        }
        this.user = this.authService.getCurrentUser();
    }

    ngAfterViewInit(): void {
        // Listen for "READY" signal from React
        window.addEventListener('message', (event) => {
            if (event.origin !== 'http://localhost:3000') return;

            if (event.data && event.data.type === 'PROFILE_READY') {
                console.log('Angular: Received PROFILE_READY, sending user data...');
                this.sendUserData();
            }
        });
    }

    onIframeLoad(): void {
        this.sendUserData();
    }

    sendUserData(): void {
        if (this.user && this.reactIframe) {
            const iframeWindow = this.reactIframe.nativeElement.contentWindow;
            if (iframeWindow) {
                // Send the user object to the React app
                iframeWindow.postMessage({
                    type: 'AUTH_SYNC',
                    user: this.user
                }, 'http://localhost:3000');
            }
        }
    }
}
