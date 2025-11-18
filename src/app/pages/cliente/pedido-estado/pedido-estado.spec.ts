import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PedidoEstado } from './pedido-estado';

describe('PedidoEstado', () => {
  let component: PedidoEstado;
  let fixture: ComponentFixture<PedidoEstado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PedidoEstado]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PedidoEstado);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
