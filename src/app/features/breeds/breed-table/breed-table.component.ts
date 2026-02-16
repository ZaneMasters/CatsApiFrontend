import { Component, OnInit } from '@angular/core';
import { CatService } from '../../../core/services/cat.service';

@Component({
  selector: 'app-breed-table',
  templateUrl: './breed-table.component.html',
  styleUrls: ['./breed-table.component.css']
})
export class BreedTableComponent implements OnInit {
  breeds: any[] = [];
  searchQuery: string = '';

  constructor(private catService: CatService) { }

  ngOnInit(): void {
    this.loadBreeds();
  }

  loadBreeds(): void {
    this.catService.getBreeds().subscribe({
      next: (data) => {
        this.breeds = data;
      },
      error: (err) => console.error('Error fetching breeds', err)
    });
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.catService.searchBreeds(this.searchQuery).subscribe({
        next: (data) => {
          this.breeds = data;
        },
        error: (err) => console.error('Error searching breeds', err)
      });
    } else {
      this.loadBreeds();
    }
  }
}
