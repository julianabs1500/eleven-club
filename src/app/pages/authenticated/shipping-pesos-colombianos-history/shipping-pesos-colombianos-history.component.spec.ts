import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ShippingPesosColombianosHistoryComponent } from './shipping-pesos-colombianos-history.component';

describe('ShippingPesosColombianosHistoryComponent', () => {
  let component: ShippingPesosColombianosHistoryComponent;
  let fixture: ComponentFixture<ShippingPesosColombianosHistoryComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ShippingPesosColombianosHistoryComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ShippingPesosColombianosHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
