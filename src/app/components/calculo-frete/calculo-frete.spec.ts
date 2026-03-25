import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalculoFrete } from './calculo-frete';

describe('CalculoFrete', () => {
  let component: CalculoFrete;
  let fixture: ComponentFixture<CalculoFrete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculoFrete]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalculoFrete);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
