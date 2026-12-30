import { Injectable } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';

import type { Moment } from 'moment';

@Injectable({
  providedIn: 'root'
})
export class UtilService {

  readonly ALL_YEARS = 'All years';

  readonly MIN_DATE = 'minDate';
  readonly MAX_DATE = 'maxDate';
  readonly TYPE = 'type';

  constructor(private formBuilder: FormBuilder) { }

  prepareYears(): string[] {
    const years = [this.ALL_YEARS];
    for (let year = new Date().getFullYear(); year >= 2010; year--) {
      years.push(year.toString());
    }
    return years;
  }

  prepareParams(form: FormGroup): any {
    const params: { [k: string]: any } = {};
    Object.keys(form.controls).forEach(key => {
      const value = form.get(key)?.value;
      if (key && value) {
        // do not add year if all years
        if (key !== 'year' || (key === 'year' && value !== this.ALL_YEARS)) {
          params[key] = value;
        }
      }
    });

    const year = params['year'];
    const minDate: Moment | undefined = params[this.MIN_DATE];
    const maxDate: Moment | undefined = params[this.MAX_DATE];
    if (year) {
      params[this.MIN_DATE] = `${year}-${minDate ? minDate.format('MM-DD') : '01-01'}`;
      params[this.MAX_DATE] = `${year}-${maxDate ? maxDate.format('MM-DD') : '12-31'}`;
    } else {
      if (minDate) {
        params[this.MIN_DATE] = minDate.format('YYYY-MM-DD');
      }
      if (maxDate) {
        params[this.MAX_DATE] = maxDate.format('YYYY-MM-DD');
      }
    }

    if (params['allTypes']) {
      params['allTypes'] = [];
    }
    return params;
  }

  defaultOptions(size: number): FormGroup {
    return this.formBuilder.group({
      size: [size],
      minDate: [],
      maxDate: [],
      minDistance: [],
      maxDistance: [],
      year: [this.ALL_YEARS],
      sort: ['date,desc'],
      allTypes: [true],
    });
  }
}
