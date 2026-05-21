export const fetchData = async (file) => {
  return new Promise((resolve, reject) => {
    setTimeout(async () => {
      try {
        const response = await fetch(`/data/${file}`)

        if (!response.ok) {
          throw new Error('Failed to fetch data')
        }

        const data = await response.json()
        resolve(data)
      } catch (error) {
        reject(error)
      }
    }, 1500)
  })
}