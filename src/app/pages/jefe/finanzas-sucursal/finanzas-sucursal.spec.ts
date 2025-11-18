import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinanzasSucursal } from './finanzas-sucursal';

describe('FinanzasSucursal', () => {
  let component: FinanzasSucursal;
  let fixture: ComponentFixture<FinanzasSucursal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinanzasSucursal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinanzasSucursal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
