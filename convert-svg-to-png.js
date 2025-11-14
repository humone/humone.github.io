const fs = require('fs');
const path = require('path');

// Simple SVG to PNG converter using canvas
const convertSVGtoPNG = async () => {
    console.log('SVG to PNG converter');
    console.log('====================\n');
    console.log('This requires the "sharp" package to be installed.');
    console.log('Run: npm install sharp\n');
    console.log('Then run: node convert-svg-to-png.js\n');

    try {
        const sharp = require('sharp');

        const iconsDir = path.join(__dirname, 'icons');
        const svgFiles = fs.readdirSync(iconsDir).filter(file => file.endsWith('.svg'));

        console.log(`Found ${svgFiles.length} SVG files to convert...\n`);

        for (const svgFile of svgFiles) {
            const svgPath = path.join(iconsDir, svgFile);
            const pngFile = svgFile.replace('.svg', '.png');
            const pngPath = path.join(iconsDir, pngFile);

            // Convert with multiple sizes
            const sizes = [128, 256, 512];

            for (const size of sizes) {
                const sizedPngPath = path.join(iconsDir, svgFile.replace('.svg', `_${size}.png`));

                await sharp(svgPath)
                    .resize(size, size)
                    .png()
                    .toFile(sizedPngPath);

                console.log(`✓ Created ${svgFile.replace('.svg', `_${size}.png`)}`);
            }

            // Default size (128px)
            await sharp(svgPath)
                .resize(128, 128)
                .png()
                .toFile(pngPath);

            console.log(`✓ Created ${pngFile} (default 128px)\n`);
        }

        console.log('\n✓ All conversions complete!');
        console.log('\nCreated sizes: 128px (default), 256px, and 512px versions');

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

convertSVGtoPNG();
