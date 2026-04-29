import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { applySeo } from '../../utils/seo'

interface SeoProps {
  title: string
  description: string
}

export const Seo = ({ title, description }: SeoProps) => {
  const location = useLocation()

  useEffect(() => {
    applySeo({
      title,
      description,
      path: location.pathname,
    })
  }, [title, description, location.pathname])

  return null
}
