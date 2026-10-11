import fs from 'fs';
import https from 'https';
import path from 'path';

const fileId = '1SVDt3SG1DIoFfBnK5H5-mmeX-BbIwYBE';
const destPath = path.join(process.cwd(), 'public', 'images', 'logo-zonetalent.png');

// Direct download URL or CDN thumbnail URL
const url = `https://lh3.googleusercontent.com/d/${fileId}`;

function downloadFile(sourceUrl, destination) {
  console.log(`Downloading Google Drive logo from: ${sourceUrl}`);
  
  const request = https.get(sourceUrl, (response) => {
    // Handle redirects
    if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
      console.log(`Following redirect to: ${response.headers.location}`);
      downloadFile(response.headers.location, destination);
      return;
    }

    if (response.statusCode !== 200) {
      console.error(`Failed to download logo. Status code: ${response.statusCode}`);
      return;
    }

    const fileStream = fs.createWriteStream(destination);
    response.pipe(fileStream);

    fileStream.on('finish', () => {
      fileStream.close();
      console.log(`Successfully downloaded of logo to: ${destination}`);
      
      // Let's print the file size to verify it downloaded data
      const stats = fs.statSync(destination);
      console.log(`Downloaded image file size: ${stats.size} bytes`);
    });
  });

  request.on('error', (err) => {
    console.error('Error downloading logo:', err.message);
  });
}

// Ensure the directory exists
const dir = path.dirname(destPath);
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

downloadFile(url, destPath);
