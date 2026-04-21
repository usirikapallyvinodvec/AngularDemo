import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DchildComponent } from './dchild.component';

describe('DchildComponent', () => {
  let component: DchildComponent;
  let fixture: ComponentFixture<DchildComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DchildComponent]
    });
    fixture = TestBed.createComponent(DchildComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
