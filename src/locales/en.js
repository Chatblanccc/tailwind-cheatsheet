// English translations
export const en = {
  // Common
  common: {
    search: 'Search classes (e.g., flex, sticky, peer)...',
    copy: 'Copy',
    copied: 'Copied',
    share: 'Share',
    shareSuccess: 'Share successful!',
    linkCopied: 'Link copied, go share it!',
    clickToCopy: 'Click to copy',
    notFound: 'No styles found',
    trySearch: 'Try searching for "flex", "color", "border", etc.',
  },

  // Navigation
  nav: {
    title: 'Tailwind Cheatsheet',
    categories: 'Categories',
  },

  // Categories
  categories: {
    layout: {
      name: 'Layout',
      description: 'Flexbox, Grid, Position, Overflow',
      items: {
        flex: {
          title: 'Flex Basics',
          description: 'Control Flex container direction and wrapping',
          examples: {
            flex: 'Flex container',
            'flex-col': 'Vertical',
            'flex-row': 'Horizontal',
            'flex-wrap': 'Allow wrap',
          },
        },
        position: {
          title: 'Position',
          description: 'Element positioning',
          examples: {
            relative: 'Relative',
            absolute: 'Absolute',
            fixed: 'Fixed',
            sticky: 'Sticky',
          },
        },
        zIndex: {
          title: 'Z-Index',
          description: 'Control element stacking order',
          examples: {
            'z-0': 'Bottom',
            'z-10': 'Level 10',
            'z-50': 'Level 50',
            '-z-10': 'Negative',
          },
        },
        grid: {
          title: 'Grid',
          description: 'Simple and powerful grid system',
          examples: {
            'grid-cols-1': '1 column',
            'grid-cols-2': '2 columns',
            'grid-cols-3': '3 columns',
            'gap-4': 'Gap 4',
          },
        },
      },
    },
    typography: {
      name: 'Typography',
      description: 'Size, Leading, Tracking, Color',
      items: {
        fontSize: {
          title: 'Font Size',
          description: 'Text size control',
        },
        leading: {
          title: 'Leading',
          description: 'Line Height (text line spacing)',
        },
        tracking: {
          title: 'Tracking',
          description: 'Letter Spacing',
        },
        textAlign: {
          title: 'Text Align & Decoration',
          description: 'Alignment and decoration',
        },
      },
    },
    backgrounds: {
      name: 'Backgrounds',
      description: 'Color, Gradient, Image',
      items: {
        colors: {
          title: 'Background Colors',
          description: 'Common background colors',
        },
        gradients: {
          title: 'Gradients',
          description: 'Beautiful gradient effects',
        },
      },
    },
    spacing: {
      name: 'Sizing & Spacing',
      description: 'Width, Height, Padding, Margin',
      items: {
        width: {
          title: 'Width',
          description: 'Element width control',
        },
        padding: {
          title: 'Padding',
          description: 'Internal spacing',
        },
        borderRadius: {
          title: 'Border Radius',
          description: 'Control element corner roundness',
        },
      },
    },
    effects: {
      name: 'Effects',
      description: 'Shadow, Opacity, Blur, Backdrop',
      items: {
        shadow: {
          title: 'Box Shadow',
          description: 'Add depth to elements',
        },
        backdropBlur: {
          title: 'Backdrop Blur',
          description: 'Glass effect (needs bg-opacity)',
        },
      },
    },
    interactivity: {
      name: 'Interactivity',
      description: 'Hover, Focus, Active, Cursor',
      items: {
        states: {
          title: 'States',
          description: 'Styles for different states',
        },
        cursor: {
          title: 'Cursor',
          description: 'Mouse pointer styles',
        },
      },
    },
    advanced: {
      name: 'Advanced',
      description: 'Filters, Mix Blend, Aspect Ratio',
      items: {
        filters: {
          title: 'Filters',
          description: 'Image processing-like effects',
        },
        mixBlend: {
          title: 'Mix Blend',
          description: 'How elements blend with background',
        },
        aspectRatio: {
          title: 'Aspect Ratio',
          description: 'Control image/video proportions',
        },
      },
    },
    animation: {
      name: 'Animation',
      description: 'Animate, Transform, Rotate',
      items: {
        animate: {
          title: 'Animation',
          description: 'Tailwind built-in keyframe animations',
        },
        transform: {
          title: 'Transform',
          description: 'Rotate, scale, and skew',
        },
      },
    },
    protips: {
      name: 'Pro Tips',
      description: 'Gradient Text, Peer, Line Clamp',
      items: {
        textEffects: {
          title: 'Advanced Text Effects',
          description: 'Text gradients and decoration',
        },
        peer: {
          title: 'Peer Selector',
          description: 'Change styles based on sibling state',
        },
        arbitrary: {
          title: 'Arbitrary Values',
          description: 'JIT mode custom syntax',
        },
        space: {
          title: 'Space & Divide',
          description: 'Quick spacing for child elements',
        },
      },
    },
  },

  // Tips
  tips: {
    title: 'Tailwind Tips',
    content: 'Use the {code} class to set styles based on sibling element states (like hover or focus), perfect for form interactions.',
  },
};

