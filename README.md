# ARD Thumbnail Extractor

A web application that extracts high-resolution thumbnail images from ARD Mediathek video URLs. The ARD Mediathek platform uses encoded image URLs with dynamic resizing, making it difficult to access thumbnails at custom resolutions. This tool simplifies the process by extracting and decoding the direct image URLs, allowing you to download thumbnails at any width you specify.

## Features

- Extract thumbnails from ARD Mediathek video page URLs
- Extract thumbnails from direct ARD image URLs
- Customize thumbnail width (default: 2560px)
- Download thumbnails with unique filenames
- Open thumbnails directly in a new browser tab

## How It Works

ARD Mediathek serves images through a dynamic image service with encoded URLs. When you inspect the HTML of an ARD Mediathek page, you'll find image URLs structured like this:

```
https://www.ardmediathek.de/img?imwidth=1280&url=https%3A%2F%2Fapi.ardmediathek.de%2Fimage-service%2Fimages%2Furn%3Aard%3Aimage%3Ac5a62db197a52937%3Fw%3D%7Bwidth%7D%26ch%3Dfa52fad331addd91
```

This application:

1. Extracts the encoded `url` parameter
2. Decodes the URL to reveal the direct API endpoint
3. Replaces the `{width}` placeholder with your custom width
4. Provides a direct download or link to the full-resolution image

## Installation

```bash
# Install dependencies
pnpm install

# Start development servers (frontend + backend)
pnpm dev
```

The application will be available at:

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

## Usage

### Option 1: Video Page URL

Paste a full ARD Mediathek video URL:

```
https://www.ardmediathek.de/video/bergfreundinnen/folge-1-wir-fliehen-vor-dem-sturm-oder-expedition-skandinavien-s04-e01/br/Y3JpZDovL2JyLmRlL2Jyb2FkY2FzdC9GMjAyNVdPMDA5NzQwQTA
```

The application will automatically fetch the page and extract the thumbnail URL.

### Option 2: Direct Image URL

Paste an ARD image URL (found in page source or network inspector):

```
https://www.ardmediathek.de/img?imwidth=1280&url=https%3A%2F%2Fapi.ardmediathek.de%2Fimage-service%2Fimages%2Furn%3Aard%3Aimage%3Ac5a62db197a52937%3Fw%3D%7Bwidth%7D%26ch%3Dfa52fad331addd91
```

### Actions

- **Direct Link**: Opens the extracted thumbnail in a new browser tab
- **Download**: Downloads the thumbnail with a unique filename (format: `{ch_id}-{width}.jpg`)

### Custom Width

Enter a custom width in pixels (default: 2560). The ARD image service will generate a thumbnail at the specified width while maintaining the aspect ratio.

## Development

```bash
# Start both frontend and backend
pnpm dev

# Start only frontend
pnpm dev:vite

# Start only backend
pnpm dev:server

# Build for production
pnpm build

# Preview production build
pnpm preview
```
