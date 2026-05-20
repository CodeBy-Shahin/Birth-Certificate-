# 🆘 Troubleshooting Guide

Quick solutions for common problems!

---

## 🖥️ LOCAL TESTING ISSUES

### "index.html won't open"
**Problem**: Double-clicking index.html doesn't open anything

**Solutions**:
1. Right-click → Open with → Choose your browser (Chrome, Firefox, Edge)
2. Or drag index.html into your browser window
3. Or use File → Open in your browser menu

**Still not working?**
- Try opening in a different browser
- Check file isn't corrupted (file size > 1 KB)
- Try: `python3 -m http.server` in terminal (opens at localhost:8000)

---

### "Images not showing locally"
**Problem**: Website opens but Birth-1.PNG doesn't display

**Solutions**:
1. Check Image/ folder is in the same directory as index.html
2. Verify file names: `Birth-1.PNG` (case-sensitive!)
3. Make sure you have: Image/Birth-1.PNG (not Image/Birth-1.png)
4. Clear browser cache: Ctrl+Shift+Delete → Clear all
5. Try opening in different browser

**Advanced troubleshooting**:
- Open browser console: F12 → Console tab
- Look for red error messages
- Screenshot and search online

---

### "Search doesn't work locally"
**Problem**: Click "Search Certificate" but nothing happens

**Solutions**:
1. Open browser console: F12 → Console tab
2. Look for red error messages
3. Check if JavaScript is enabled (usually is)
4. Try with demo data: BRN001 / BN001
5. Clear browser cache and refresh (Ctrl+F5)
6. Try different browser

---

## 🌐 DEPLOYMENT ISSUES

### "Files won't upload to Netlify"
**Problem**: Drag and drop doesn't work

**Solutions**:
1. Use "New site" button → "Deploy manually"
2. Click the folder icon and select files
3. Or use Netlify CLI: `npm install -g netlify-cli`
4. Then: `netlify deploy`

**Can't select folder?**
- Zip the folder first
- Upload the zip file
- Netlify auto-extracts it

---

### "GitHub Pages not deploying"
**Problem**: Files uploaded but site shows 404 error

**Solutions**:
1. Verify files are in `/root` directory (not in a subfolder)
2. Check Settings → Pages shows `main` branch
3. Wait 2-3 minutes for initial deployment
4. Clear browser cache (Ctrl+Shift+Delete)
5. Try different browser
6. Force refresh: Ctrl+Shift+R or Cmd+Shift+R (Mac)

**Still 404?**
- Make sure `index.html` exists in root
- Check file structure in your repository
- Try redeploying (go to Actions tab, re-run workflow)

---

### "My Netlify URL shows 'Page Not Found'"
**Problem**: Site deployed but shows error

**Solutions**:
1. Wait 1-2 minutes for DNS to update
2. Clear browser cache completely
3. Try in private/incognito window
4. Check Netlify build logs (Deployments tab)
5. Verify all files were uploaded correctly
6. Check for 404 errors in the deploy log

---

### "Images won't load after deployment"
**Problem**: Website works but Birth-1.PNG shows broken image icon

**Solutions**:
1. **Check Image/ folder was uploaded**:
   - Go to repository → check Image/ folder exists
   - Verify Birth-1.PNG is there

2. **Check file names are correct**:
   - Must be: `Birth-1.PNG` (not birth-1.png)
   - File names are case-sensitive!

3. **Check path in script.js**:
   - Open script.js
   - Find: `'Image/Birth-1.PNG'`
   - Make sure path matches exactly

4. **Clear CDN cache**:
   - If using Cloudflare: Clear cache
   - Wait 5 minutes
   - Refresh page (Ctrl+F5)

5. **Try absolute URL**:
   - Instead of `Image/Birth-1.PNG`
   - Use: `https://yourdomain.com/Image/Birth-1.PNG`

---

### "Site is super slow"
**Problem**: Website loads very slowly

**Solutions**:
1. **Compress images**:
   - Use TinyPNG.com
   - Reduce to under 1 MB
   - Optimize before uploading

2. **Use faster hosting**:
   - Switch from GitHub Pages to Netlify
   - Or use Cloudflare Pages
   - Better CDN = faster global speed

3. **Check browser**:
   - Try different browser
   - Clear cache
   - Disable extensions

4. **Monitor performance**:
   - Use PageSpeed Insights
   - Check Lighthouse score
   - Target: > 90

---

## 📱 MOBILE & BROWSER ISSUES

### "Website looks broken on mobile"
**Problem**: Design is messed up on phone

**Solutions**:
1. Check zoom level (should be 100%)
2. Rotate phone between portrait/landscape
3. Clear browser cache
4. Try different mobile browser
5. Check if CSS file loaded properly

**CSS not loading?**
- Open browser dev tools (F12)
- Check Network tab
- Look for red errors for style.css

---

### "Site doesn't work in Internet Explorer"
**Problem**: IE shows errors or broken layout

**Solution**: 
- Internet Explorer is outdated
- Use Chrome, Firefox, Edge, or Safari instead
- IE is no longer supported by modern web standards

---

### "Works in Chrome but not Firefox"
**Problem**: Different browsers show different results

**Solutions**:
1. Clear cache in Firefox: Menu → History → Clear Recent History
2. Check browser console for JavaScript errors
3. Try disabling extensions
4. Update Firefox to latest version
5. Check if Firefox has JavaScript disabled

---

## 🔧 CODE & CUSTOMIZATION ISSUES

### "I changed something and it broke"
**Problem**: Website stopped working after editing

**Solutions**:
1. **Check for syntax errors**:
   - If editing .js: look for missing semicolons, brackets
   - If editing .css: check for missing braces
   - If editing .html: check tags are closed

2. **Undo your changes**:
   - Use Ctrl+Z repeatedly
   - Or restore from original files

3. **Browser dev tools**:
   - Press F12
   - Check Console tab for error messages
   - Error messages usually point to the problem

4. **Fix step-by-step**:
   - Make one small change
   - Test
   - If it works, keep going
   - If it breaks, undo

---

### "Download button doesn't work"
**Problem**: Click download but nothing happens

**Solutions**:
1. Check browser download settings
2. Check if pop-ups are blocked
3. Try different browser
4. Check browser console (F12) for errors
5. Try downloading to different location

**Advanced**: 
- Some servers block downloads
- Use a proper download manager
- Check CORS settings if using API

---

### "Colors look wrong"
**Problem**: Website has different colors than I set

**Solutions**:
1. Hard refresh browser: Ctrl+Shift+R or Cmd+Shift+R
2. Clear browser cache completely
3. Check you edited `style.css` (not a different file)
4. Verify color format is correct: `#1e40af` (hex code)
5. Wait 5 minutes for CDN cache to clear

---

### "I want to change the form fields"
**Problem**: Want to add or remove search fields

**Solutions**:
1. Edit `index.html` to add/remove form fields
2. Edit `script.js` to handle new validation
3. Update config.js if needed
4. Test thoroughly before deploying
5. Deploy changes to your hosting platform

**Example - Add new field**:
```html
<!-- In index.html, add: -->
<div class="form-group">
    <label for="phone">Phone Number:</label>
    <input type="tel" id="phone" name="phone" required>
</div>

<!-- In script.js, add validation -->
const phone = document.getElementById('phone').value.trim();
if (!phone) {
    showMessage('Please enter phone number', 'error');
    return;
}
```

---

## 🔗 DEPLOYMENT PLATFORM SPECIFIC

### Netlify Issues

**"Deployment failed"**
- Check build log (Deployments → click deployment)
- Look for error messages
- Re-deploy or use manual upload

**"Can't connect GitHub account"**
- Verify GitHub account is public
- Authorize Netlify access to your account
- Try reconnecting

**"URL is ugly"**
- Go to Site settings → Change site name
- Custom domains also available
- Or register custom domain separately

---

### GitHub Pages Issues

**"Settings → Pages is not showing"**
- Make sure you have a public repository
- Scroll down to find Pages section
- Verify you have Admin access

**"Default branch not available"**
- Make sure you pushed code to GitHub
- Verify branch exists (usually 'main' or 'master')
- Try using 'main' if 'master' not available

**"Build failed"**
- You might have GitHub Actions issue
- Go to Actions tab → check workflow
- Usually just need to wait and retry

---

### Vercel Issues

**"Import failed"**
- Verify repository is public
- Re-authorize Vercel with GitHub
- Try manual import instead of automatic

**"Build failed"**
- Check build logs
- Ensure framework is set to "Other" (static site)
- No build command needed for static sites

---

## 🐛 DEBUG WITH BROWSER CONSOLE

**How to open browser console**:
1. Press `F12`
2. Click "Console" tab
3. Look for red error messages

**Common errors**:

**"script.js:45 Uncaught TypeError"**
- JavaScript error at line 45
- Check that line in script.js
- Usually missing bracket or syntax error

**"Failed to load resource: Image/Birth-1.PNG"**
- Image file not found
- Check file exists in Image/ folder
- Check file name spelling and case

**"Mixed Content: The page was loaded over HTTPS"**
- Happens if mixing HTTPS and HTTP
- All free hosts use HTTPS by default
- Usually fixes itself

---

## 📞 WHEN ALL ELSE FAILS

1. **Search online**: Copy error message + search Google
2. **Stack Overflow**: https://stackoverflow.com
3. **MDN Docs**: https://developer.mozilla.org (HTML/CSS/JavaScript help)
4. **Official Documentation**:
   - Netlify: https://docs.netlify.com
   - GitHub: https://docs.github.com
   - Vercel: https://vercel.com/docs
5. **Contact support**:
   - Netlify: https://netlify.com/support
   - GitHub: https://support.github.com
   - Vercel: https://vercel.com/support

---

## ✅ EVERYTHING WORKING? CONGRATULATIONS!

If you got your site working, that's awesome! 🎉

Next steps:
- Share your URL
- Get custom domain
- Add more features
- Monitor analytics

**Enjoy your new website!** 🚀

---

## 📋 Quick Reference

| Problem | Solution |
|---------|----------|
| Images not showing | Check Image/ folder, verify file names (case-sensitive) |
| Search doesn't work | Clear cache, check console for errors, try demo data |
| Site is slow | Compress images, use Cloudflare Pages |
| Mobile looks broken | Check zoom, clear cache, try different browser |
| Deployment failed | Check build logs, verify all files uploaded |
| My URL doesn't work | Wait 2-5 minutes, clear cache, refresh (Ctrl+Shift+R) |
| Changed code and broke it | Use browser console (F12) to find errors |
| Still stuck? | Search error online + "GitHub Pages" or platform name |

---

**Need more help?** Refer to README.md or DEPLOYMENT_GUIDE.md
