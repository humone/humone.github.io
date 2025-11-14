# Icons Folder

This folder contains SVG icons for your Wii Menu portfolio website.

## Icon Files

- `about.svg` - User/person icon
- `projects.svg` - Briefcase icon
- `skills.svg` - Lightning bolt icon
- `experience.svg` - Target/bullseye icon
- `contact.svg` - Mail/envelope icon
- `resume.svg` - Document/paper icon
- `github.svg` - GitHub logo
- `linkedin.svg` - LinkedIn logo

## How to Edit

SVG files are text-based and can be edited with:
- **Any text editor** (VS Code, Notepad++, etc.)
- **Vector graphic software** (Figma, Adobe Illustrator, Inkscape)
- **Online editors** (Figma, SVG-edit.com)

## Customization Tips

### Change Colors
Find the `fill="#3B82F6"` attribute and replace with your color:
```svg
fill="#FF0000"  <!-- Red -->
fill="#00FF00"  <!-- Green -->
fill="#9333EA"  <!-- Purple -->
```

### Change Size
The icons are 64x64px. Edit the `width` and `height`:
```svg
<svg width="128" height="128" viewBox="0 0 64 64">
```

### Simplify Icons
Remove paths or shapes you don't want by deleting entire `<path>`, `<rect>`, or `<circle>` elements.

## Using the Icons

To use these icons in your HTML instead of emojis, replace the emoji with an img tag:

```html
<!-- Before (emoji) -->
<div class="channel-icon">👤</div>

<!-- After (SVG file) -->
<img src="icons/about.svg" alt="About" class="channel-icon">
```

## Resources

- [SVG Tutorial](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorial)
- [Color Picker](https://htmlcolorcodes.com/)
- [Free Icon Sets](https://heroicons.com/)
