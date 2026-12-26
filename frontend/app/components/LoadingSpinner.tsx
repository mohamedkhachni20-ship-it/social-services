import { Loader2 } from "lucide-react"

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg"
  text?: string
}

export default function LoadingSpinner({ size = "md", text }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-10 h-10",
    lg: "w-16 h-16",
  }
  
  const borderClasses = {
    sm: "border-2",
    md: "border-3",
    lg: "border-4",
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 animate-fade-in">
      <div className="relative flex items-center justify-center mb-4">
        {/* Outer glowing gradient spinner */}
        <div className={`absolute ${sizeClasses[size]} ${borderClasses[size]} rounded-full border-t-blue-500 border-r-indigo-500 border-b-purple-500 border-l-transparent animate-spin glow-shadow`}></div>
        {/* Center dot */}
        <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
      </div>
      {text && (
        <p className="text-gray-600 dark:text-gray-300 font-medium font-[family-name:var(--font-outfit)] mt-2">
          {text}
        </p>
      )}
    </div>
  )
}

