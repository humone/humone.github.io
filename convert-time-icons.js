const fs = require('fs');
const path = require('path');

// Convert time icons from SVG to PNG
const convertTimeIcons = async () => {
    console.log('Time Icons SVG to PNG Converter');
    console.log('================================\n');
    console.log('This requires the "sharp" package to be installed.');
    console.log('Run: npm install sharp\n');

    try {
        const sharp = require('sharp');

        const timeIconsDir = path.join(__dirname, 'icons', 'time');
        const svgFiles = fs.readdirSync(timeIconsDir).filter(file => file.endsWith('.svg'));

        console.log(`Found ${svgFiles.length} SVG files to convert...\n`);

        const size = 32; // Icon size for top bar

        for (const svgFile of svgFiles) {
            const svgPath = path.join(timeIconsDir, svgFile);
            const pngFile = svgFile.replace('.svg', '.png');
            const pngPath = path.join(timeIconsDir, pngFile);

            await sharp(svgPath)
                .resize(size, size)
                .png()
                .toFile(pngPath);

            console.log(`✓ Created ${pngFile} (${size}x${size}px)`);
        }

        console.log('\n✓ All time icon conversions complete!');

    } catch (error) {
        if (error.code === 'MODULE_NOT_FOUND') {
            console.log('ERROR: sharp package not found.');
            console.log('\nPlease install it first by running:');
            console.log('  npm install sharp');
        } else {
            console.error('Error:', error.message);
        }
    }
};

convertTimeIcons();
