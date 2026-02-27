import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAttendance } from './create-attendance';

describe('CreateAttendance', () => {
  let component: CreateAttendance;
  let fixture: ComponentFixture<CreateAttendance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateAttendance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateAttendance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
