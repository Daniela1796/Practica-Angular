import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BalotaComponent } from './balota';

describe('Balota', () => {
  let component: BalotaComponent;
  let fixture: ComponentFixture<BalotaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BalotaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BalotaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
