import { HttpParams } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';

import * as moment from 'moment';

import { UtilService } from './util.service';

describe('UtilService', () => {
  let service: UtilService;

  beforeEach(() => {
    service = new UtilService(new FormBuilder());
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('omits year and date filters when All years has no explicit bounds', () => {
    const form = service.defaultOptions(25);
    const params = new HttpParams({ fromObject: service.prepareParams(form) });

    expect(params.has('year')).toBeFalse();
    expect(params.has('minDate')).toBeFalse();
    expect(params.has('maxDate')).toBeFalse();
    expect(params.get('size')).toBe('25');
  });

  it('serializes explicit date bounds with their own years when All years is selected', () => {
    const form = service.defaultOptions(25);
    const minDate = moment('2020-04-03', 'YYYY-MM-DD', true);
    const maxDate = moment('2022-10-12', 'YYYY-MM-DD', true);
    form.patchValue({ minDate, maxDate });

    const params = new HttpParams({ fromObject: service.prepareParams(form) });

    expect(params.has('year')).toBeFalse();
    expect(params.get('minDate')).toBe('2020-04-03');
    expect(params.get('maxDate')).toBe('2022-10-12');
    expect(form.value.minDate).toBe(minDate);
    expect(form.value.maxDate).toBe(maxDate);
  });

  it('leaves the other end open when All years has only an end date', () => {
    const form = service.defaultOptions(25);
    form.patchValue({ maxDate: moment('2022-10-12', 'YYYY-MM-DD', true) });

    const params = new HttpParams({ fromObject: service.prepareParams(form) });

    expect(params.has('minDate')).toBeFalse();
    expect(params.get('maxDate')).toBe('2022-10-12');
  });

  it('uses the entire selected year when no custom dates are given', () => {
    const form = service.defaultOptions(25);
    form.patchValue({ year: '2021' });

    const params = service.prepareParams(form);

    expect(params.minDate).toBe('2021-01-01');
    expect(params.maxDate).toBe('2021-12-31');
  });

  it('uses each custom month and day independently in the selected year', () => {
    const form = service.defaultOptions(25);
    form.patchValue({
      year: '2021',
      minDate: moment('2020-04-03', 'YYYY-MM-DD', true),
      maxDate: moment('2022-10-12', 'YYYY-MM-DD', true),
    });

    const params = service.prepareParams(form);

    expect(params.minDate).toBe('2021-04-03');
    expect(params.maxDate).toBe('2021-10-12');
  });
});
