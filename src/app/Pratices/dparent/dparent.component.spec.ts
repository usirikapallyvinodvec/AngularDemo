import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DparentComponent } from './dparent.component';

describe('DparentComponent', () => {
  let component: DparentComponent;
  let fixture: ComponentFixture<DparentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DparentComponent]
    });
    fixture = TestBed.createComponent(DparentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
