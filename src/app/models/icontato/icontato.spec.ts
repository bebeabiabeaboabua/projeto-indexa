import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IContato } from './icontato';

describe('IContato', () => {
  let component: IContato;
  let fixture: ComponentFixture<IContato>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IContato]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IContato);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
