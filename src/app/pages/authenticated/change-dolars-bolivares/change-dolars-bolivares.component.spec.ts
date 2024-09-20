import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ChangeDolarsBolivaresComponent } from './change-dolars-bolivares.component';

describe('ChangeDolarsBolivaresComponent', () => {
  let component: ChangeDolarsBolivaresComponent;
  let fixture: ComponentFixture<ChangeDolarsBolivaresComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ChangeDolarsBolivaresComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ChangeDolarsBolivaresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
