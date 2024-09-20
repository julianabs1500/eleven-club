import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ShippingBolivaresHistoryComponent } from './shipping-bolivares-history.component';

describe('ShippingBolivaresHistoryComponent', () => {
  let component: ShippingBolivaresHistoryComponent;
  let fixture: ComponentFixture<ShippingBolivaresHistoryComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ShippingBolivaresHistoryComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ShippingBolivaresHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
