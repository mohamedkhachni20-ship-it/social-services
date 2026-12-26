export const uploadFile = async (file: File, type: string): Promise<string> => {
  const formData = new FormData()
  formData.append("file", file)
  formData.append("type", type)

  const response = await fetch("http://localhost:8080/api/files/upload", {
    method: "POST",
    body: formData,
  })

  if (!response.ok) {
    throw new Error(`Erreur lors de l'upload du fichier ${type}`)
  }

  const result = await response.json()
  return result.filePath
}

export const validateFile = (file: File, maxSizeMB = 5): string | null => {
  // Vérifier la taille
  const maxSizeBytes = maxSizeMB * 1024 * 1024
  if (file.size > maxSizeBytes) {
    return `Le fichier ne doit pas dépasser ${maxSizeMB}MB`
  }

  // Vérifier le type
  const allowedTypes = ["application/pdf", "image/jpeg", "image/jpg", "image/png", "image/gif"]

  if (!allowedTypes.includes(file.type)) {
    return "Type de fichier non supporté. Utilisez PDF, JPEG, PNG ou GIF"
  }

  return null
}

export const getFileIcon = (fileName: string) => {
  const extension = fileName.split(".").pop()?.toLowerCase()

  switch (extension) {
    case "pdf":
      return "📄"
    case "jpg":
    case "jpeg":
    case "png":
    case "gif":
      return "🖼️"
    default:
      return "📎"
  }
}
