import { TestBed } from '@angular/core/testing';

import { Uerservice } from './uerservice';

describe('Uerservice', () => {
  let service: Uerservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Uerservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
