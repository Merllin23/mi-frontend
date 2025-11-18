import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventarioLocal } from './inventario-local';

describe('InventarioLocal', () => {
  let component: InventarioLocal;
  let fixture: ComponentFixture<InventarioLocal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventarioLocal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InventarioLocal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
