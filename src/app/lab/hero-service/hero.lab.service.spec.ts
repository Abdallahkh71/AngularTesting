import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController,
} from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { HeroServiceForLab } from './hero.lab.service';
import { Ihero } from '../../models/ihero';

describe('3-hero service (http) testing:', () => {
  let service: HeroServiceForLab;
  let httpMock: HttpTestingController;

  const heroesUrl = 'http://localhost:3000/heroes';

  const mockHeroes: Ihero[] = [
    { id: 1, name: 'Superman', strength: 100 },
    { id: 2, name: 'Batman', strength: 85 },
  ];

  const mockHero: Ihero = { id: 1, name: 'Superman Updated', strength: 99 };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(), // ← required for zoneless Angular
        provideHttpClient(), // ← replaces HttpClientModule
        provideHttpClientTesting(), // ← replaces HttpClientTestingModule
        HeroServiceForLab,
      ],
    });

    service = TestBed.inject(HeroServiceForLab);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('getHeroes function: send request and receive response successfully', () => {
    let result: Ihero[] | undefined;
    service.getHeroes().subscribe((heroes: Ihero[]) => (result = heroes));

    const req = httpMock.expectOne(heroesUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mockHeroes);

    expect(result).toEqual(mockHeroes);
    expect(result?.length).toBe(2);
  });

  it('updateHero function: send request and receive response successfully', () => {
    let result: Ihero | undefined;
    service
      .updateHero(mockHero)
      .subscribe((response: Ihero) => (result = response));

    const req = httpMock.expectOne(heroesUrl);
    expect(req.request.method).toBe('PUT');
    expect(req.request.headers.get('Content-Type')).toBe('application/json');
    expect(req.request.body).toEqual(mockHero);
    req.flush(mockHero);

    expect(result).toEqual(mockHero);
  });
});
