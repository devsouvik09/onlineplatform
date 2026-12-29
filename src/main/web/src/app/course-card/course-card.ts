import { Component, Input } from '@angular/core';

export interface Course {
  title: string;
  instructor: string;
  category: string;
  rating: string;
  reviews: string;
  price: string;
  originalPrice: string;
  label: string;
  image: string;
  imageAlt: string;
  tone: string;
}

@Component({
  selector: 'app-course-card',
  templateUrl: './course-card.html',
  styleUrl: './course-card.scss',
})
export class CourseCard {
  @Input({ required: true }) course!: Course;
}
