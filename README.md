# Elite Fitness Studio Website

A modern, professional, high-conversion gym website with a premium fitness aesthetic. Built with HTML, CSS, and JavaScript.

## Features

### Pages
- **Home Page**: Hero section, philosophy, services, transformations preview, testimonials, Instagram feed, and contact CTA
- **About Page**: Gym story, mission/values, trainer profiles, and facility features
- **Programs Page**: Membership pricing, specialized programs, and comparison tables
- **Transformations Page**: Before/after galleries with client stories and testimonials
- **Gallery Page**: Filterable photo gallery with lightbox viewer
- **Contact Page**: Contact form, location map, and quick action buttons
- **Member Login**: Authentication portal for members
- **Dashboard**: Member progress tracking (workouts, measurements, photos)

### Design Features
- Modern dark theme with energetic orange accents
- Mobile-first responsive design
- Smooth scrolling and subtle animations
- Premium typography using Montserrat font
- High-quality placeholder images from Unsplash
- Interactive elements and hover effects
- SEO-friendly structure

### Member Dashboard Features
- Progress overview with key stats
- Goal tracking with progress bars
- Workout logging system
- Body measurement tracking
- Progress photo gallery
- Persistent login state

## File Structure

```
├── index.html              # Home page
├── about.html              # About page
├── programs.html           # Programs & pricing
├── transformations.html    # Success stories
├── gallery.html            # Photo gallery
├── contact.html            # Contact page
├── login.html              # Member login
├── dashboard.html          # Member dashboard
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   ├── script.js          # Main JavaScript
│   └── dashboard.js       # Dashboard functionality
└── README.md              # This file
```

## Getting Started

1. Open `index.html` in a web browser to view the website
2. Navigate through pages using the navigation menu
3. Test the member login (use any email/password for demo)
4. Explore the dashboard features after logging in

## Customization

### Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary: #ff6b35;      /* Main brand color */
    --secondary: #1a1a1a;    /* Secondary color */
    --accent: #ffd700;       /* Accent color */
    --text: #ffffff;         /* Text color */
    --bg-dark: #0a0a0a;      /* Dark background */
    --bg-light: #1a1a1a;     /* Light background */
}
```

### Content
- Update text content directly in HTML files
- Replace placeholder images with your own
- Modify contact information in footer sections
- Update pricing and program details in `programs.html`

### Images
Replace Unsplash URLs with your own images:
- Hero sections: High-quality gym/training photos
- Transformations: Before/after client photos
- Gallery: Facility and equipment photos
- Trainers: Professional headshots

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- HTML5
- CSS3 (Grid, Flexbox, Animations)
- JavaScript (ES6+)
- Google Fonts (Montserrat)
- Unsplash (Placeholder Images)

## Future Enhancements

- Backend integration for form submissions
- Real authentication system
- Payment gateway integration
- Class booking system
- Email notifications
- Admin panel for content management
- Blog section
- Live chat support

## Notes

- This is a frontend demo with simulated login functionality
- Forms currently show alerts instead of submitting to a backend
- Member dashboard data is stored in localStorage
- Replace placeholder content with actual gym information
- Add proper backend for production use

## License

This template is free to use for personal and commercial projects.

---

Built with modern web technologies for optimal performance and user experience.
