import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CriaturasPage } from './criaturas.page';

describe('CriaturasPage', () => {
  let component: CriaturasPage;
  let fixture: ComponentFixture<CriaturasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CriaturasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
