import { Component, OnInit } from '@angular/core';
import { CatService } from '../../../core/services/cat.service';

@Component({
  selector: 'app-breed-list',
  templateUrl: './breed-list.component.html',
  styleUrls: ['./breed-list.component.css']
})
export class BreedListComponent implements OnInit {
  breeds: any[] = [];
  selectedBreedId: string = '';
  selectedBreed: any = null;
  breedImages: any[] = [];
  currentImageIndex: number = 0;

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

  onBreedSelect(): void {
    if (!this.selectedBreedId) return;

    // Fetch breed details (although we might already have basic info in breeds list, 
    // the requirement says "get details by ID" so let's use that endpoint)
    this.catService.getBreedById(this.selectedBreedId).subscribe({
      next: (data) => {
        this.selectedBreed = data;
      },
      error: (err) => console.error('Error fetching breed details', err)
    });

    // Fetch images
    this.catService.getBreedImages(this.selectedBreedId).subscribe({
      next: (images) => {
        this.breedImages = images;
        this.currentImageIndex = 0;
      },
      error: (err) => console.error('Error fetching images', err)
    });
  }

  nextImage(): void {
    if (this.breedImages.length > 0) {
      this.currentImageIndex = (this.currentImageIndex + 1) % this.breedImages.length;
    }
  }

  prevImage(): void {
    if (this.breedImages.length > 0) {
      this.currentImageIndex = (this.currentImageIndex - 1 + this.breedImages.length) % this.breedImages.length;
    }
  }
}
