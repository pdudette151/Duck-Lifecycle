import { TestBed } from '@angular/core/testing';

import { Duckfarm } from './duckfarm';

describe('Duckfarm', () => {
  let service: Duckfarm;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Duckfarm);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
