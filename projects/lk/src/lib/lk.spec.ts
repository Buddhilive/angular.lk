import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Lk } from './lk';

describe('Lk', () => {
  let component: Lk;
  let fixture: ComponentFixture<Lk>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lk],
    }).compileComponents();

    fixture = TestBed.createComponent(Lk);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
