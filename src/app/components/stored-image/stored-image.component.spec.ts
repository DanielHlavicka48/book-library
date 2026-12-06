import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoredImageComponent } from './stored-image.component';

describe('StoredImageComponent', () => {
  let component: StoredImageComponent;
  let fixture: ComponentFixture<StoredImageComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(StoredImageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
