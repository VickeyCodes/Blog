# Personal Blog Homepage

A responsive personal blog homepage built with React, featuring blog post cards, category filtering, search functionality, and pagination.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Blog Post Cards**: Clean card layout displaying title, image placeholder, description, and date
- **Category Filtering**: Filter posts by Tech, Travel, Food, or view All posts
- **Search Functionality**: Search posts by title or description keywords
- **Pagination**: Navigate through posts with a limit of 6 posts per page
- **Modern UI**: Clean, modern design with hover effects and smooth transitions

## Technologies Used

- **React 18** - UI framework with hooks (useState, useEffect, useMemo)
- **CSS3** - Custom styling with responsive grid layout
- **JavaScript ES6+** - Modern JavaScript features

## React Concepts Demonstrated

- **Props & State**: Component communication and state management
- **Responsive Grid**: CSS Grid for adaptive layouts
- **Filtering**: Dynamic content filtering based on user input
- **UI Layout**: Modern card-based layout design
- **Conditional Rendering**: Show/hide content based on state
- **Pagination**: Client-side pagination with navigation controls

## Project Structure

```
src/
├── components/
│   ├── BlogCard.js          # Individual blog post card
│   ├── SearchBox.js         # Search input component
│   ├── FilterButtons.js     # Category filter buttons
│   └── Pagination.js        # Pagination controls
├── data/
│   └── mockData.js          # Sample blog post data
├── App.js                   # Main application component
├── index.js                 # React entry point
└── index.css                # Global styles
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Features in Detail

### Blog Post Cards
- Display title, category, description, and formatted date
- Hover effects with elevation animation
- Click handlers ready for navigation (logs to console)
- Category badges with color coding

### Search & Filter
- Real-time search as you type
- Case-insensitive search across title and description
- Category filter buttons with active state
- Results update automatically

### Pagination
- Shows 6 posts per page
- Previous/Next navigation
- Direct page number navigation
- Shows current page range and total posts
- Automatically resets to page 1 when filters change

### Responsive Design
- Mobile-first approach
- Grid layout adapts to screen size
- Touch-friendly buttons and interactions
- Optimized typography and spacing

## Sample Data

The application includes 15 sample blog posts across three categories:
- **Tech**: React, Node.js, CSS, JavaScript, Machine Learning
- **Travel**: Tokyo, Europe, Bali, Iceland, Himalayas
- **Food**: Pizza, French Pastry, Mediterranean Diet, Sourdough, Farm-to-Table

## Customization

You can easily customize the blog by:
- Modifying the `mockBlogPosts` array in `src/data/mockData.js`
- Updating the color scheme in `src/index.css`
- Changing the posts per page limit in `App.js` (POSTS_PER_PAGE constant)
- Adding new categories to the `categories` array

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.
