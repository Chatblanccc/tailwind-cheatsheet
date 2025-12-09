// 中文翻译
export const zh = {
  // 通用
  common: {
    search: '搜索类名 (例如: flex, sticky, peer)...',
    copy: '复制',
    copied: '已复制',
    share: '分享',
    shareSuccess: '分享成功！',
    linkCopied: '链接已复制，快去分享吧！',
    clickToCopy: '点击复制',
    notFound: '未找到相关样式',
    trySearch: '尝试搜索 "flex", "color", "border" 等关键词',
  },

  // 导航
  nav: {
    title: 'Tailwind 速查表',
    categories: '目录 Categories',
  },

  // 分类
  categories: {
    layout: {
      name: '布局 (Layout)',
      description: 'Flexbox, Grid, Position, Overflow',
      items: {
        flex: {
          title: 'Flex 基础',
          description: '控制 Flex 容器的方向和换行',
          examples: {
            flex: 'Flex 容器',
            'flex-col': '垂直排列',
            'flex-row': '水平排列',
            'flex-wrap': '允许换行',
          },
        },
        position: {
          title: '定位 (Position)',
          description: '元素的定位方式',
          examples: {
            relative: '相对定位',
            absolute: '绝对定位',
            fixed: '固定定位',
            sticky: '粘性定位',
          },
        },
        zIndex: {
          title: '层级 (Z-Index)',
          description: '控制元素的堆叠顺序',
          examples: {
            'z-0': '底层',
            'z-10': '层级 10',
            'z-50': '层级 50',
            '-z-10': '负层级',
          },
        },
        grid: {
          title: 'Grid 网格',
          description: '简单强大的网格系统',
          examples: {
            'grid-cols-1': '1 列',
            'grid-cols-2': '2 列',
            'grid-cols-3': '3 列',
            'gap-4': '间距 4',
          },
        },
      },
    },
    typography: {
      name: '排版 (Typography)',
      description: 'Size, Leading, Tracking, Color',
      items: {
        fontSize: {
          title: '字体大小',
          description: '文本尺寸控制',
        },
        leading: {
          title: '行高 (Leading)',
          description: 'Line Height (文本行间距)',
        },
        tracking: {
          title: '字间距 (Tracking)',
          description: 'Letter Spacing',
        },
        textAlign: {
          title: '文本对齐与修饰',
          description: '对齐方式与装饰线',
        },
      },
    },
    backgrounds: {
      name: '背景 (Backgrounds)',
      description: 'Color, Gradient, Image',
      items: {
        colors: {
          title: '背景颜色',
          description: '常用的背景色谱',
        },
        gradients: {
          title: '渐变背景 (Gradients)',
          description: '精美的渐变色效果',
        },
      },
    },
    spacing: {
      name: '尺寸与间距 (Sizing)',
      description: 'Width, Height, Padding, Margin',
      items: {
        width: {
          title: '宽度 (Width)',
          description: '元素宽度控制',
        },
        padding: {
          title: '内边距 (Padding)',
          description: '元素内部的空间',
        },
        borderRadius: {
          title: '圆角 (Border Radius)',
          description: '控制元素边角的圆润程度',
        },
      },
    },
    effects: {
      name: '效果与滤镜 (Effects)',
      description: 'Shadow, Opacity, Blur, Backdrop',
      items: {
        shadow: {
          title: '阴影 (Box Shadow)',
          description: '增加元素的层次感',
        },
        backdropBlur: {
          title: '背景模糊 (Backdrop Blur)',
          description: '毛玻璃效果 (需配合 bg-opacity)',
        },
      },
    },
    interactivity: {
      name: '交互 (Interactivity)',
      description: 'Hover, Focus, Active, Cursor',
      items: {
        states: {
          title: '状态 (States)',
          description: '不同状态下的样式',
        },
        cursor: {
          title: '光标样式 (Cursor)',
          description: '鼠标指针样式',
        },
      },
    },
    advanced: {
      name: '高级特效 (Advanced)',
      description: 'Filters, Mix Blend, Aspect Ratio',
      items: {
        filters: {
          title: '滤镜 (Filters)',
          description: '类似图像处理软件的效果',
        },
        mixBlend: {
          title: '混合模式 (Mix Blend)',
          description: '元素与其背景如何混合',
        },
        aspectRatio: {
          title: '长宽比 (Aspect Ratio)',
          description: '控制图片或视频的比例',
        },
      },
    },
    animation: {
      name: '动画与变换 (Anim)',
      description: 'Animate, Transform, Rotate',
      items: {
        animate: {
          title: '原生动画 (Animation)',
          description: 'Tailwind 内置的关键帧动画',
        },
        transform: {
          title: '变换 (Transform)',
          description: '旋转、缩放与倾斜',
        },
      },
    },
    protips: {
      name: 'Pro 技巧 (Pro Tips)',
      description: 'Gradient Text, Peer, Line Clamp',
      items: {
        textEffects: {
          title: '高级文本效果',
          description: '文字渐变与修饰',
        },
        peer: {
          title: '兄弟选择器 (Peer)',
          description: '根据兄弟元素状态改变样式',
        },
        arbitrary: {
          title: '任意值 (Arbitrary)',
          description: 'JIT 模式自定义写法',
        },
        space: {
          title: '空间与分割 (Space & Divide)',
          description: '快速处理子元素间距',
        },
      },
    },
  },

  // Tips
  tips: {
    title: 'Tailwind Tips',
    content: '使用 {code} 类可以根据兄弟元素的状态（如 hover 或 focus）来设置样式，非常适合表单交互。',
  },
};

