import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ChangeDolarsPesosColombianosComponent } from './change-dolars-pesos-colombianos.component';

describe('ChangeDolarsPesosColombianosComponent', () => {
  let component: ChangeDolarsPesosColombianosComponent;
  let fixture: ComponentFixture<ChangeDolarsPesosColombianosComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ChangeDolarsPesosColombianosComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ChangeDolarsPesosColombianosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
