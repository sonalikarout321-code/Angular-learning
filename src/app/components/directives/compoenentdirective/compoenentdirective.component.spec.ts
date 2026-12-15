import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompoenentdirectiveComponent } from './compoenentdirective.component';

describe('CompoenentdirectiveComponent', () => {
  let component: CompoenentdirectiveComponent;
  let fixture: ComponentFixture<CompoenentdirectiveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompoenentdirectiveComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompoenentdirectiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
