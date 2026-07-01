import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatchingRequests } from './matching-requests';

describe('MatchingRequests', () => {
  let component: MatchingRequests;
  let fixture: ComponentFixture<MatchingRequests>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatchingRequests],
    }).compileComponents();

    fixture = TestBed.createComponent(MatchingRequests);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
