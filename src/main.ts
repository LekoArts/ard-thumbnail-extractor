import './style.css'

async function extractThumbnailFromWebpage(webpageUrl: string): Promise<string> {
  // Call backend API to extract thumbnail URL
  const response = await fetch('http://localhost:3000/api/extract-thumbnail', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url: webpageUrl }),
  })
  
  if (!response.ok) {
    throw new Error('Failed to fetch thumbnail from backend')
  }
  
  const data = await response.json()
  
  if (data.error) {
    throw new Error(data.error)
  }
  
  if (!data.thumbnailUrl) {
    throw new Error('Could not find thumbnailUrl in webpage. Please use the direct image URL instead.')
  }
  
  return data.thumbnailUrl
}

function isWebpageUrl(url: string): boolean {
  // Check if it's a full ARD Mediathek webpage URL (not an image URL)
  return url.startsWith('https://www.ardmediathek.de/') && 
         !url.includes('/img?')
}

function extractDirectUrl(ardUrl: string, customWidth: number): string {
  // Extract the 'url' query parameter from the ARD URL
  const urlMatch = ardUrl.match(/[?&]url=([^&]+)/)
  
  if (!urlMatch || !urlMatch[1]) {
    throw new Error('Invalid ARD URL: No "url" parameter found')
  }
  
  // Decode the URL-encoded parameter
  const decodedUrl = decodeURIComponent(urlMatch[1])
  
  // Verify it's an api.ardmediathek.de URL
  if (!decodedUrl.includes('api.ardmediathek.de')) {
    throw new Error('Invalid ARD URL: Must contain api.ardmediathek.de')
  }
  
  // Replace {width} with the custom width
  const finalUrl = decodedUrl.replace('{width}', customWidth.toString())
  
  return finalUrl
}

async function processArdUrl(ardUrl: string, customWidth: number): Promise<string> {
  // If it's a webpage URL, try to extract the thumbnail URL from it
  if (isWebpageUrl(ardUrl)) {
    const thumbnailUrl = await extractThumbnailFromWebpage(ardUrl)
    return extractDirectUrl(thumbnailUrl, customWidth)
  }
  
  // Otherwise, process as direct image URL
  return extractDirectUrl(ardUrl, customWidth)
}

// Get DOM elements
const urlInput = document.querySelector<HTMLInputElement>('#ard-url')!
const widthInput = document.querySelector<HTMLInputElement>('#custom-width')!
const errorMessage = document.querySelector<HTMLDivElement>('#error-message')!
const directLinkBtn = document.querySelector<HTMLButtonElement>('#direct-link-btn')!
const downloadBtn = document.querySelector<HTMLButtonElement>('#download-btn')!

// Handle Direct Link button
directLinkBtn.addEventListener('click', async () => {
  try {
    const ardUrl = urlInput.value.trim()
    const customWidth = parseInt(widthInput.value, 10)
    
    if (!ardUrl) {
      errorMessage.textContent = 'Please enter an ARD URL'
      return
    }
    
    // Show processing state for webpage URLs
    if (isWebpageUrl(ardUrl)) {
      errorMessage.textContent = 'Extracting image URL from webpage...'
    }
    
    const directUrl = await processArdUrl(ardUrl, customWidth)
    errorMessage.textContent = ''
    
    // Open in new tab
    window.open(directUrl, '_blank')
  } catch (error) {
    errorMessage.textContent = error instanceof Error ? error.message : 'Invalid URL'
  }
})

// Handle Download button
downloadBtn.addEventListener('click', async () => {
  try {
    const ardUrl = urlInput.value.trim()
    const customWidth = parseInt(widthInput.value, 10)
    
    if (!ardUrl) {
      errorMessage.textContent = 'Please enter an ARD URL'
      return
    }
    
    // Show processing state for webpage URLs
    if (isWebpageUrl(ardUrl)) {
      errorMessage.textContent = 'Extracting image URL from webpage...'
    }
    
    const directUrl = await processArdUrl(ardUrl, customWidth)
    errorMessage.textContent = ''
    
    // Extract the ch parameter for unique filename
    const chMatch = directUrl.match(/[?&]ch=([^&]+)/)
    const chId = chMatch ? chMatch[1] : 'unknown'
    
    // Show loading state
    downloadBtn.textContent = 'Downloading...'
    downloadBtn.disabled = true
    
    // Fetch the image
    const response = await fetch(directUrl)
    if (!response.ok) {
      throw new Error('Failed to fetch image')
    }
    
    const blob = await response.blob()
    const blobUrl = URL.createObjectURL(blob)
    
    // Create a temporary anchor element to trigger download
    const a = document.createElement('a')
    a.href = blobUrl
    a.download = `${chId}-${customWidth}.jpg`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    
    // Clean up the blob URL
    URL.revokeObjectURL(blobUrl)
    
    // Reset button state
    downloadBtn.textContent = 'Download'
    downloadBtn.disabled = false
  } catch (error) {
    errorMessage.textContent = error instanceof Error ? error.message : 'Download failed'
    downloadBtn.textContent = 'Download'
    downloadBtn.disabled = false
  }
})
