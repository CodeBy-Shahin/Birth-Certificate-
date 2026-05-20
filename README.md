# Birth Certificate Verification System

A modern, responsive web application for verifying and viewing birth certificates online. This application allows users to search for birth certificates using their registration number and birth number.

![Status](https://img.shields.io/badge/status-active-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

## Features

✅ **Easy Search Interface** - Simple and intuitive form to search for certificates  
✅ **Instant Verification** - Quick certificate lookup and display  
✅ **Beautiful UI** - Modern, responsive design that works on all devices  
✅ **Download Capability** - Download certificate images locally  
✅ **Mobile Friendly** - Fully responsive on smartphones and tablets  
✅ **Free Hosting** - Deployed on GitHub Pages at no cost  

## Live Demo

Visit: [https://yourUsername.github.io/Birth-Certificate-Check/](https://yourUsername.github.io/Birth-Certificate-Check/)

## How to Use

1. **Enter Registration Number** - Input your birth registration number
2. **Enter Birth Number** - Input your birth number (ID)
3. **Click Search** - Click the "Search Certificate" button
4. **View Certificate** - Your certificate will be displayed
5. **Download** - Optionally download the certificate as PNG

## Demo Credentials

For testing purposes, you can use any input values:
- **Registration Number**: BRN001
- **Birth Number**: BN001

## Project Structure

```
Birth-Certificate-Check/
├── index.html          # Main HTML file
├── style.css           # Styling and responsive design
├── script.js           # JavaScript functionality
├── Image/
│   ├── Birth-1.PNG     # Certificate image 1
│   ├── Birth-C.PNG     # Certificate image 2
│   └── Untitled document (1).pdf  # Additional document
└── README.md           # This file
```

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Hosting**: GitHub Pages (Free)
- **Design**: Responsive, Mobile-First Approach

## Installation & Local Setup

### Prerequisites
- A web browser (Chrome, Firefox, Edge, Safari)
- No installation needed for usage!

### Running Locally
1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/Birth-Certificate-Check.git
   cd Birth-Certificate-Check
   ```

2. Open `index.html` in your web browser
   ```bash
   # On Windows
   start index.html
   
   # On Mac
   open index.html
   
   # On Linux
   xdg-open index.html
   ```

## Deployment Guide (Free)

### Option 1: GitHub Pages (Recommended)

1. **Create a GitHub Account** (if you don't have one)
   - Visit https://github.com/signup

2. **Create a New Repository**
   - Click "New Repository"
   - Name it: `Birth-Certificate-Check`
   - Make it **Public**
   - Click "Create Repository"

3. **Upload Files**
   - Click "Add file" → "Upload files"
   - Select all files from your project folder
   - Commit changes

4. **Enable GitHub Pages**
   - Go to Settings → Pages
   - Select Source: `main` branch, `/ (root)`
   - Save
   - Your site will be live at: `https://yourusername.github.io/Birth-Certificate-Check/`

### Option 2: Netlify (Also Free)

1. **Go to Netlify**: https://netlify.com
2. **Sign up** with GitHub
3. **Drag & Drop** your project folder
4. Your site will be deployed instantly!

### Option 3: Vercel (Also Free)

1. **Go to Vercel**: https://vercel.com
2. **Sign in** with GitHub
3. **Import** your GitHub repository
4. Click Deploy

## API Integration (Future Enhancement)

To connect to a real database, modify `script.js`:

```javascript
async function searchCertificate(regNum, birthNum) {
    const response = await fetch('/api/certificates/' + regNum + '/' + birthNum);
    const data = await response.json();
    return data;
}
```

## Security Notes

⚠️ **Important**: This is a frontend-only application. For production use:
- Implement proper authentication
- Use HTTPS for all connections
- Store sensitive data securely on a backend server
- Validate all inputs on the server side
- Implement rate limiting

## Customization

### Change the Certificate Image
Edit `script.js` and modify the image path:
```javascript
certificateData = { 
    image: 'Image/Your-Image.PNG',  // Change this path
    verified: true 
};
```

### Modify Colors
Edit `style.css` and change the CSS variables:
```css
:root {
    --primary-color: #1e40af;      /* Change this */
    --secondary-color: #0f766e;    /* Change this */
    --success-color: #16a34a;      /* Change this */
}
```

### Add More Search Fields
Edit `index.html` to add more form fields, then update the validation in `script.js`

## Browser Support

- ✅ Chrome (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ✅ Mobile browsers

## Troubleshooting

**Issue**: "Certificate not found"
- **Solution**: Make sure both fields are filled with at least 3 characters

**Issue**: Images not loading
- **Solution**: Ensure `Image/` folder path is correct in `script.js`

**Issue**: Page looks broken on mobile
- **Solution**: Check browser zoom level and try clearing cache (Ctrl+Shift+Delete)

## Future Enhancements

- [ ] Database integration with backend API
- [ ] User authentication system
- [ ] Certificate printing option
- [ ] Multiple language support (Bengali, English)
- [ ] Email verification codes
- [ ] Admin dashboard

## Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/improvement`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add new feature'`)
5. Push to the branch (`git push origin feature/improvement`)
6. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For questions or issues, please:
- Create an issue on GitHub
- Contact us via email

## References

- Similar System: https://bdris.dscc.gov.bd/
- Original Repo: https://github.com/CodeBy-Shahin/Birth-Certificate-

## Acknowledgments

- Built with HTML5, CSS3, and Vanilla JavaScript
- Inspired by Bangladesh Birth Registration System
- Icons and design principles from modern web standards

---

**Made with ❤️ | Last Updated: May 2026**
