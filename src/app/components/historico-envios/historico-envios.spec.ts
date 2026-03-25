import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoricoEnvios } from './historico-envios';

describe('HistoricoEnvios', () => {
  let component: HistoricoEnvios;
  let fixture: ComponentFixture<HistoricoEnvios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoricoEnvios]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoricoEnvios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
