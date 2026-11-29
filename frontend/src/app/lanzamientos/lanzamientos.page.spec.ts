import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LanzamientosPage } from './lanzamientos.page';

describe('LanzamientosPage', () => {
  let component: LanzamientosPage;
  let fixture: ComponentFixture<LanzamientosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LanzamientosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
