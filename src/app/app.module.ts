import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { StarRatingComponent } from './star-rating/star-rating.component';

@NgModule({
  bootstrap: [AppComponent],
  declarations: [AppComponent,StarRatingComponent],
  imports: [CommonModule, BrowserModule],
})
export class AppModule {}
