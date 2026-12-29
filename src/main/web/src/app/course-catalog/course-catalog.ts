import { Component, Input } from '@angular/core';
import { Course, CourseCard } from '../course-card/course-card';

@Component({
  selector: 'app-course-catalog',
  imports: [CourseCard],
  templateUrl: './course-catalog.html',
  styleUrl: './course-catalog.scss',
})
export class CourseCatalog {
  @Input({ required: true }) courses: Course[] = [];
  protected readonly categories = [
    'All courses',
    'Design',
    'Development',
    'Business',
    'Photography',
    'Personal growth',
  ];
  protected selectedCategory = 'All courses';

  protected get filteredCourses(): Course[] {
    return this.selectedCategory === 'All courses'
      ? this.courses
      : this.courses.filter((course) => course.category === this.selectedCategory);
  }

  protected selectCategory(category: string): void {
    this.selectedCategory = category;
  }
}
