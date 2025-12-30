import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serve } from '@hono/node-server'

const app = new Hono()

// Enable CORS for frontend
app.use('/*', cors())

app.post('/api/extract-thumbnail', async (c) => {
  try {
    const { url } = await c.req.json()
    
    if (!url) {
      return c.json({ error: 'URL is required' }, 400)
    }

    // Fetch the webpage
    const response = await fetch(url)
    
    if (!response.ok) {
      return c.json({ error: 'Failed to fetch webpage' }, 500)
    }

    const html = await response.text()
    
    // Extract thumbnailUrl from meta tag
    const metaMatch = html.match(/<meta\s+(?:property|itemprop)="thumbnailUrl"\s+content="([^"]+)"/)
    
    if (!metaMatch || !metaMatch[1]) {
      return c.json({ 
        error: 'Could not find thumbnailUrl in webpage. Please use the direct image URL instead.' 
      }, 404)
    }

    return c.json({ thumbnailUrl: metaMatch[1] })
  } catch (error) {
    console.error('Error extracting thumbnail:', error)
    return c.json({ 
      error: error instanceof Error ? error.message : 'Failed to extract thumbnail' 
    }, 500)
  }
})

const port = 3000
console.log(`Server is running on http://localhost:${port}`)

serve({
  fetch: app.fetch,
  port
})
