import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlldaytaskComponent } from './alldaytask.component';

describe('AlldaytaskComponent', () => {
  let component: AlldaytaskComponent;
  let fixture: ComponentFixture<AlldaytaskComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlldaytaskComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlldaytaskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
