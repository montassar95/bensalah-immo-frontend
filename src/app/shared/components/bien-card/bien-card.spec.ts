import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BienCard } from './bien-card';

describe('BienCard', () => {
  let component: BienCard;
  let fixture: ComponentFixture<BienCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BienCard],
    }).compileComponents();

    fixture = TestBed.createComponent(BienCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
