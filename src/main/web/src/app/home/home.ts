import { Component } from '@angular/core';
import { Course } from '../course-card/course-card';
import { CourseCatalog } from '../course-catalog/course-catalog';
import { LandingHero } from '../landing-hero/landing-hero';
import { TopNav } from '../top-nav/top-nav';

@Component({
  selector: 'app-home',
  imports: [CourseCatalog, LandingHero, TopNav],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected searchQuery = '';

  protected readonly courses: Course[] = [
    {
      title: 'The Complete UI Design Course: Figma to Portfolio',
      instructor: 'Maya Chen',
      category: 'Design',
      rating: '4.9',
      reviews: '2,840',
      price: '$18.99',
      originalPrice: '$84.99',
      label: 'Bestseller',
      image: '/assets/course-design.svg',
      imageAlt: 'Illustrated design portfolio on a desktop screen',
      tone: 'lavender',
    },
    {
      title: 'Build Beautiful Websites with Modern CSS',
      instructor: 'Jordan Lee',
      category: 'Development',
      rating: '4.8',
      reviews: '1,965',
      price: '$16.99',
      originalPrice: '$69.99',
      label: 'Popular',
      image: '/assets/course-development.svg',
      imageAlt: 'Illustrated code editor in a web development workspace',
      tone: 'mint',
    },
    {
      title: 'Creative Photography: Find Your Point of View',
      instructor: 'Amara Okafor',
      category: 'Photography',
      rating: '4.9',
      reviews: '1,420',
      price: '$21.99',
      originalPrice: '$79.99',
      label: 'New',
      image: '/assets/course-photography.svg',
      imageAlt: 'Illustration of a camera capturing a landscape',
      tone: 'peach',
    },
    {
      title: 'Confident Communication for Creative Teams',
      instructor: 'Noah Williams',
      category: 'Business',
      rating: '4.7',
      reviews: '986',
      price: '$14.99',
      originalPrice: '$59.99',
      label: 'Bestseller',
      image: '/assets/course-business.svg',
      imageAlt: 'Illustration of a creative team working together',
      tone: 'blue',
    },
  ];

  protected get filteredCourses(): Course[] {
    const query = this.searchQuery.toLocaleLowerCase();
    if (!query) {
      return this.courses;
    }

    return this.courses.filter((course) =>
      [course.title, course.instructor, course.category]
        .some((value) => value.toLocaleLowerCase().includes(query)),
    );
  }

  protected updateSearchQuery(query: string): void {
    this.searchQuery = query;
  }
}
