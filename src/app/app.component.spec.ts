import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Component, provideZonelessChangeDetection } from '@angular/core';
import { provideTranslateService } from '@ngx-translate/core';
import { AppComponent } from './app.component';
import { NavbarComponent } from '@shared/components/navbar/navbar.component';
import { describe, beforeEach, it, expect } from 'vitest';

@Component({
  selector: 'navbar',
  template: ``,
})
export class NavBarMockComponent {}

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let app: AppComponent;
  let compiled: HTMLDivElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        provideTranslateService({ defaultLanguage: 'en' }),
      ],
    })
      .overrideComponent(AppComponent, {
        add: {
          imports: [NavBarMockComponent],
        },
        remove: {
          imports: [NavbarComponent],
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    app = fixture.componentInstance;
    compiled = fixture.nativeElement;
  });

  it('should create the app', () => {
    expect(app).toBeTruthy();
  });

  it('should render app-navbar', () => {
    const navbar = compiled.querySelector('navbar');

    expect(navbar).toBeDefined();
  });

  it('should render outer-outlet', () => {
    const router = compiled.querySelector('router-outlet');

    expect(router).toBeDefined();
  });
});
