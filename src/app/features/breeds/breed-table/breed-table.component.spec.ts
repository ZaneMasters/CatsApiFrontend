import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { BreedTableComponent } from './breed-table.component';

describe('BreedTableComponent', () => {
  let component: BreedTableComponent;
  let fixture: ComponentFixture<BreedTableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BreedTableComponent],
      imports: [
        HttpClientTestingModule,
        FormsModule
      ]
    });
    fixture = TestBed.createComponent(BreedTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
