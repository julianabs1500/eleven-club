import { TestBed } from '@angular/core/testing';

import { InfoPagosService } from './info-pagos.service';

describe('InfoPagosService', () => {
  let service: InfoPagosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InfoPagosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
