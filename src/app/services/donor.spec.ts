import { TestBed } from '@angular/core/testing';

import { Donor } from './donor.service';

describe('Donor', () => {
  let service: Donor;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Donor);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
