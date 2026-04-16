import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalProduct } from './signal-product';

describe('SignalProduct', () => {
  let component: SignalProduct;
  let fixture: ComponentFixture<SignalProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignalProduct);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
