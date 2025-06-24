import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { provideRouter } from '@angular/router';
import { Component } from '@angular/core';
import { NavbarComponent } from '@shared/components/navbar/navbar.component';
import { provideTranslateService } from '@ngx-translate/core';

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
      providers: [provideRouter([]), provideTranslateService({ defaultLanguage: 'en' })],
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
    const router = compiled.querySelector('router-outlet');

    expect(navbar).toBeDefined();
    expect(router).toBeDefined();
  });
});
