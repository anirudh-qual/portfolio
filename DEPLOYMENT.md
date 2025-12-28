# 🚀 GitHub Pages Deployment Guide

This guide will walk you through deploying your portfolio website to GitHub Pages for free hosting.

## Prerequisites

- A GitHub account
- Git installed on your computer
- Basic knowledge of Git commands

## Step-by-Step Deployment

### 1. Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name your repository (e.g., `portfolio` or `my-portfolio`)
5. Make it **Public** (required for free GitHub Pages)
6. Don't initialize with README (we already have one)
7. Click "Create repository"

### 2. Upload Your Files

#### Option A: Using Git (Recommended)

1. **Initialize Git in your local folder**
   ```bash
   cd /path/to/your/portfolio
   git init
   ```

2. **Add your files to Git**
   ```bash
   git add .
   git commit -m "Initial commit: Portfolio website"
   ```

3. **Connect to your GitHub repository**
   ```bash
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```

#### Option B: Using GitHub Web Interface

1. Go to your repository on GitHub
2. Click "uploading an existing file"
3. Drag and drop all your files:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
4. Add a commit message
5. Click "Commit changes"

### 3. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to "Pages" section (in the left sidebar)
4. Under "Source", select "Deploy from a branch"
5. Choose "main" branch
6. Select "/ (root)" folder
7. Click "Save"

### 4. Wait for Deployment

- GitHub will build and deploy your site
- This usually takes 1-5 minutes
- You'll see a green checkmark when it's ready
- Your site will be available at: `https://yourusername.github.io/your-repo-name`

## Custom Domain (Optional)

If you want to use a custom domain:

1. **Purchase a domain** (from Namecheap, GoDaddy, etc.)
2. **Add CNAME file** to your repository:
   - Create a file named `CNAME` (no extension)
   - Add your domain: `yourdomain.com`
3. **Update DNS settings** with your domain provider:
   - Add CNAME record: `yourdomain.com` → `yourusername.github.io`
4. **Update GitHub Pages settings**:
   - Go to repository Settings → Pages
   - Add your custom domain
   - Check "Enforce HTTPS"

## Troubleshooting

### Common Issues

1. **Site not loading**
   - Check if repository is public
   - Verify GitHub Pages is enabled
   - Wait 5-10 minutes for initial deployment

2. **Styling not working**
   - Ensure all file paths are correct
   - Check browser console for errors
   - Verify CSS file is properly linked

3. **Images not showing**
   - Use relative paths for images
   - Check file names and extensions
   - Ensure images are committed to repository

### Performance Tips

1. **Optimize images** before uploading
2. **Minimize file sizes** where possible
3. **Use CDN links** for external resources
4. **Enable GitHub Pages caching**

## Updating Your Site

### Using Git (Recommended)

```bash
# Make your changes locally
# Then push to GitHub
git add .
git commit -m "Update portfolio content"
git push
```

### Using GitHub Web Interface

1. Go to your repository
2. Click on the file you want to edit
3. Click the pencil icon to edit
4. Make your changes
5. Commit the changes

## Analytics (Optional)

To track visitors to your portfolio:

1. **Google Analytics**:
   - Create a Google Analytics account
   - Get your tracking ID
   - Add the tracking code to your `index.html`

2. **GitHub Pages Analytics**:
   - Go to repository Settings → Pages
   - Enable "GitHub Pages analytics"

## Security Considerations

- Keep your repository public for free hosting
- Don't include sensitive information in your code
- Use environment variables for any API keys
- Regularly update dependencies

## Support

If you encounter issues:

1. Check GitHub Pages documentation
2. Review browser console for errors
3. Test locally before deploying
4. Ask for help in GitHub community

---

**Your portfolio is now live and ready to impress! 🎉** 