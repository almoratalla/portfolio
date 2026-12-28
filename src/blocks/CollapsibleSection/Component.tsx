'use client'

import React, { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import RichText from '@/components/RichText'
import { cn } from 'src/utilities/cn'
import type { CollapsibleSectionBlock as CollapsibleSectionProps } from '@/payload-types'

type Props = {
  className?: string
} & CollapsibleSectionProps

export const CollapsibleSectionComponent: React.FC<Props> = ({
  className,
  title,
  initialState = 'collapsed',
  displayMode = 'titleOnly',
  previewText,
  content,
  style = 'default',
}) => {
  const [isExpanded, setIsExpanded] = useState(initialState === 'expanded')
  const sectionId = useId().replace(/:/g, '')
  const headingId = `collapsible-heading-${sectionId}`
  const contentId = `collapsible-content-${sectionId}`

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded)
  }

  const getStyleClasses = () => {
    const baseClasses = 'my-6 overflow-hidden'

    // When in title-only mode and collapsed, we'll add the border at the header level instead
    const needsSectionBorder = !(displayMode === 'titleOnly' && !isExpanded);

    switch (style) {
      case 'minimal':
        return `${baseClasses} ${needsSectionBorder ? 'bg-gray-50 dark:bg-gray-800/20' : ''}`
      case 'bordered':
        return `${baseClasses} ${needsSectionBorder ? 'border-b border-gray-200 dark:border-gray-700' : ''}`
      case 'shadowed':
        return `${baseClasses} shadow-sm`
      default:
        return `${baseClasses}`
    }
  }

  const renderCollapsedContent = () => {
    if (displayMode === 'titleWithPreview' && previewText) {
      return (
        <div className="mt-2 text-gray-600 dark:text-gray-300">
          <p className="line-clamp-2">{previewText}</p>
          <div className="flex justify-center mt-2 mb-1">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setIsExpanded(true)
              }}
              className="px-3 py-1 text-sm text-[#7e00fd] dark:text-[#9d4dff] hover:text-[#5f249f] dark:hover:text-[#b47dff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7e00fd] dark:focus-visible:outline-[#9d4dff]"
            >
              See more
            </button>
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <div className={cn(getStyleClasses(), className)}>
      <div 
        className={`py-3 px-4 cursor-pointer group ${!isExpanded && displayMode === 'titleOnly' ? 'border-b border-gray-200 dark:border-gray-700' : ''}`} 
        onClick={toggleExpanded}
      >
        <div className="flex items-center justify-between">
          <h3
            id={headingId}
            className={`text-lg font-medium transition-colors leading-none ${isExpanded ? 'text-[#7e00fd] dark:text-[#9d4dff]' : 'group-hover:text-[#7e00fd] dark:group-hover:text-[#9d4dff]'}`}
          >
            {title}
          </h3>
          
          <button 
            type="button"
            className={`transition-opacity ml-3 flex items-center justify-center ${displayMode === 'titleOnly' && !isExpanded ? 'opacity-70 hover:opacity-100' : 'opacity-40 hover:opacity-100'}`}
            onClick={(e) => {
              e.stopPropagation()
              toggleExpanded()
            }}
            aria-controls={contentId}
            aria-expanded={isExpanded}
            aria-label={isExpanded ? 'Collapse section' : 'Expand section'}
          >
            <ChevronDown 
              className={`transition-transform text-[#7e00fd] dark:text-[#9d4dff] ${isExpanded ? 'rotate-180 h-4 w-4' : displayMode === 'titleOnly' ? 'h-5 w-5' : 'h-4 w-4'}`} 
            />
          </button>
        </div>
        
        {!isExpanded && renderCollapsedContent()}
      </div>

      <div
        className="px-4 pb-3 pt-1"
        id={contentId}
        role="region"
        aria-labelledby={headingId}
        hidden={!isExpanded}
      >
        <div className="prose prose-gray dark:prose-invert max-w-none">
          <RichText content={content} enableGutter={false} />
        </div>
      </div>
    </div>
  )
}
