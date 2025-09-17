import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrationsViewComponent } from './registrations-view.component';

describe('RegistrationsViewComponent', () => {
  let component: RegistrationsViewComponent;
  let fixture: ComponentFixture<RegistrationsViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrationsViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrationsViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
