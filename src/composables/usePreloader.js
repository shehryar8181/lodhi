import { ref, nextTick } from 'vue'

export function usePreloader() {
  const isLoaded = ref(false)
  const progress = ref(0)

  const loadImage = (src) => {
    return new Promise((resolve) => {
      if (!src || src.startsWith('data:')) {
        resolve()
        return
      }

      const img = new Image()
      img.onload = () => resolve()
      img.onerror = () => resolve()
      img.src = src
    })
  }

  const loadVideo = (src) => {
    return new Promise((resolve) => {
      if (!src || src.startsWith('data:')) {
        resolve()
        return
      }

      const video = document.createElement('video')
      video.preload = 'metadata'
      video.muted = true
      video.playsInline = true

      const handleCanPlay = () => {
        video.removeEventListener('canplay', handleCanPlay)
        video.removeEventListener('error', handleError)
        video.removeEventListener('loadedmetadata', handleCanPlay)
        resolve()
      }

      const handleError = () => {
        video.removeEventListener('canplay', handleCanPlay)
        video.removeEventListener('error', handleError)
        video.removeEventListener('loadedmetadata', handleCanPlay)
        resolve()
      }

      video.addEventListener('canplay', handleCanPlay, { once: true })
      video.addEventListener('loadedmetadata', handleCanPlay, { once: true })
      video.addEventListener('error', handleError, { once: true })
      video.src = src
      video.load()
    })
  }

  const extractBackgroundImages = () => {
    const images = new Set()
    const sheets = Array.from(document.styleSheets)

    sheets.forEach((sheet) => {
      try {
        const rules = Array.from(sheet.cssRules || [])
        rules.forEach((rule) => {
          if (rule.style && rule.style.backgroundImage) {
            const match = rule.style.backgroundImage.match(/url\(['"]?([^'"]+)['"]?\)/)
            if (match && match[1]) {
              const url = match[1]
              if (!url.startsWith('data:') && !url.startsWith('http')) {
                images.add(url)
              }
            }
          }
        })
      } catch (e) {
        // Cross-origin stylesheets may throw
      }
    })

    return Array.from(images)
  }

  const loadAllAssets = async () => {
    await nextTick()
    await new Promise((resolve) => setTimeout(resolve, 100))

    const tasks = []
    let completed = 0
    const totalTasks = 3

    const fontPromise = document.fonts.ready.then(() => {
      completed++
      progress.value = Math.round((completed / totalTasks) * 100)
    })
    tasks.push(fontPromise)

    const imagePromise = (async () => {
      await nextTick()
      const imageElements = Array.from(document.querySelectorAll('img'))
      const imageSources = imageElements
        .map((img) => img.src || img.dataset.src || img.getAttribute('src'))
        .filter(Boolean)

      const bgImages = extractBackgroundImages()
      const allImageSources = [...imageSources, ...bgImages]
      const uniqueImages = [...new Set(allImageSources)]

      await Promise.all(uniqueImages.map((src) => loadImage(src)))
      completed++
      progress.value = Math.round((completed / totalTasks) * 100)
    })()
    tasks.push(imagePromise)

    const videoPromise = (async () => {
      await nextTick()
      const videoElements = Array.from(document.querySelectorAll('video'))
      const videoSources = videoElements
        .map((video) => video.src || video.getAttribute('src'))
        .filter(Boolean)

      await Promise.all(videoSources.map((src) => loadVideo(src)))
      completed++
      progress.value = Math.round((completed / totalTasks) * 100)
    })()
    tasks.push(videoPromise)

    await Promise.all(tasks)
    progress.value = 100

    await new Promise((resolve) => setTimeout(resolve, 300))
    isLoaded.value = true
  }

  return {
    isLoaded,
    progress,
    loadAllAssets,
  }
}

