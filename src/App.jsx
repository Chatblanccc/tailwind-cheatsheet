import React, { useState, useEffect } from 'react';
import { Search, Copy, Check, Layout, Type, Palette, Box, Layers, Zap, Menu, X, MousePointer2, Wand2, PlayCircle, Star, Image as ImageIcon, Move, Share2 } from 'lucide-react';
import { useLanguage } from './contexts/LanguageContext';
import { useTheme } from './contexts/ThemeContext';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { ThemeToggle } from './components/ThemeToggle';

// --- 数据定义 ---

const categories = [
  {
    id: 'layout',
    name: '布局 (Layout)',
    icon: <Layout className="w-5 h-5" />,
    description: 'Flexbox, Grid, Position, Overflow',
    items: [
      {
        title: 'Flex 基础',
        description: '控制 Flex 容器的方向和换行',
        examples: [
          { class: 'flex', label: 'Flex 容器' },
          { class: 'flex-col', label: '垂直排列' },
          { class: 'flex-row', label: '水平排列' },
          { class: 'flex-wrap', label: '允许换行' },
        ],
        preview: (cls) => (
          <div className={`${cls.includes('flex') ? cls : 'flex ' + cls} gap-2 p-2 bg-slate-100 dark:bg-slate-700 rounded border border-slate-200 dark:border-slate-600 h-24 w-full`}>
            <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white text-xs">1</div>
            <div className="w-8 h-8 bg-blue-400 rounded flex items-center justify-center text-white text-xs">2</div>
            <div className="w-8 h-8 bg-blue-300 rounded flex items-center justify-center text-white text-xs">3</div>
          </div>
        )
      },
      {
        title: '定位 (Position)',
        description: '元素的定位方式',
        examples: [
          { class: 'relative', label: '相对定位' },
          { class: 'absolute', label: '绝对定位' },
          { class: 'fixed', label: '固定定位' },
          { class: 'sticky', label: '粘性定位' },
        ],
        preview: (cls) => (
          <div className="relative w-full h-24 bg-slate-100 dark:bg-slate-700 rounded border border-slate-200 dark:border-slate-600 overflow-hidden p-2">
            <div className="text-xs text-slate-400 dark:text-slate-500 mb-2">Container (relative)</div>
            {cls === 'absolute' ? (
               <>
                <div className="absolute top-2 right-2 w-8 h-8 bg-red-500 rounded flex items-center justify-center text-white text-[10px]">Abs</div>
                <div className="w-full h-8 bg-slate-200 dark:bg-slate-600 rounded mb-1"></div>
               </>
            ) : cls === 'fixed' ? (
                <div className="flex items-center justify-center h-full text-xs text-slate-500 dark:text-slate-400">Fixed (参照窗口)</div>
            ) : (
                <div className={`${cls} top-0 left-0 w-16 h-8 bg-blue-500 text-white text-[10px] flex items-center justify-center rounded`}>{cls}</div>
            )}
          </div>
        )
      },
      {
        title: '层级 (Z-Index)',
        description: '控制元素的堆叠顺序',
        examples: [
          { class: 'z-0', label: '底层' },
          { class: 'z-10', label: '层级 10' },
          { class: 'z-50', label: '层级 50' },
          { class: '-z-10', label: '负层级' },
        ],
        preview: (cls) => (
          <div className="relative w-full h-20 flex items-center justify-center isolate">
            <div className="absolute w-10 h-10 bg-blue-500 rounded-full left-[35%] z-10"></div>
            <div className={`absolute w-10 h-10 bg-red-500 rounded-full right-[35%] -ml-4 mt-4 border-2 border-white ${cls}`}></div>
          </div>
        )
      },
      {
        title: 'Grid 网格',
        description: '简单强大的网格系统',
        examples: [
          { class: 'grid-cols-1', label: '1 列' },
          { class: 'grid-cols-2', label: '2 列' },
          { class: 'grid-cols-3', label: '3 列' },
          { class: 'gap-4', label: '间距 4' },
        ],
        preview: (cls) => (
          <div className={`grid ${cls.includes('gap') ? 'grid-cols-3 ' + cls : cls + ' gap-2'} p-2 bg-slate-100 dark:bg-slate-700 rounded w-full`}>
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-6 bg-emerald-400 rounded flex items-center justify-center text-white text-xs">{i}</div>
            ))}
          </div>
        )
      }
    ]
  },
  {
    id: 'typography',
    name: '排版 (Typography)',
    icon: <Type className="w-5 h-5" />,
    description: 'Size, Leading, Tracking, Color',
    items: [
      {
        title: '字体大小',
        description: '文本尺寸控制',
        examples: [
          { class: 'text-xs', label: 'XS (12px)' },
          { class: 'text-sm', label: 'SM (14px)' },
          { class: 'text-base', label: 'Base (16px)' },
          { class: 'text-lg', label: 'LG (18px)' },
          { class: 'text-xl', label: 'XL (20px)' },
          { class: 'text-2xl', label: '2XL (24px)' },
        ],
        preview: (cls) => (
          <div className="p-2 flex items-center justify-center h-16 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded">
            <p className={`${cls} text-slate-800 dark:text-slate-200`}>Tailwind</p>
          </div>
        )
      },
      {
        title: '行高 (Leading)',
        description: 'Line Height (文本行间距)',
        examples: [
          { class: 'leading-none', label: '紧凑 (1)' },
          { class: 'leading-tight', label: '较紧 (1.25)' },
          { class: 'leading-normal', label: '正常 (1.5)' },
          { class: 'leading-loose', label: '宽松 (2)' },
        ],
        preview: (cls) => (
          <div className="p-2 w-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded h-24 overflow-hidden">
            <p className={`${cls} text-xs text-slate-600 dark:text-slate-300`}>
              这是一段测试文本，用于展示不同的行高效果。合理的行高能显著提升阅读体验，特别是在长段落中。
            </p>
          </div>
        )
      },
      {
        title: '字间距 (Tracking)',
        description: 'Letter Spacing',
        examples: [
          { class: 'tracking-tighter', label: '极紧' },
          { class: 'tracking-tight', label: '较紧' },
          { class: 'tracking-wide', label: '较宽' },
          { class: 'tracking-widest', label: '极宽' },
        ],
        preview: (cls) => (
          <div className="p-2 flex items-center justify-center h-12 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded">
            <p className={`${cls} text-sm font-bold text-slate-800 dark:text-slate-200 uppercase`}>Spacing</p>
          </div>
        )
      },
      {
        title: '文本对齐与修饰',
        description: '对齐方式与装饰线',
        examples: [
          { class: 'text-left', label: '左对齐' },
          { class: 'text-center', label: '居中' },
          { class: 'text-right', label: '右对齐' },
          { class: 'underline', label: '下划线' },
          { class: 'line-through', label: '删除线' },
          { class: 'italic', label: '斜体' },
        ],
        preview: (cls) => (
          <div className="p-2 w-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded">
            <p className={`${cls} text-slate-700 dark:text-slate-300 w-full`}>示例文本 Text</p>
          </div>
        )
      }
    ]
  },
  {
    id: 'backgrounds',
    name: '背景 (Backgrounds)',
    icon: <Palette className="w-5 h-5" />,
    description: 'Color, Gradient, Image',
    items: [
      {
        title: '背景颜色',
        description: '常用的背景色谱',
        examples: [
          { class: 'bg-slate-100', label: 'Slate' },
          { class: 'bg-red-500', label: 'Red' },
          { class: 'bg-blue-600', label: 'Blue' },
          { class: 'bg-emerald-500', label: 'Emerald' },
          { class: 'bg-amber-400', label: 'Amber' },
        ],
        preview: (cls) => (
          <div className={`${cls} w-full h-16 rounded flex items-center justify-center text-white/90 text-xs font-bold shadow-sm`}>
            BG
          </div>
        )
      },
      {
        title: '渐变背景 (Gradients)',
        description: '精美的渐变色效果',
        examples: [
          { class: 'bg-gradient-to-r from-cyan-500 to-blue-500', label: '蓝青渐变' },
          { class: 'bg-gradient-to-tr from-pink-500 to-yellow-500', label: '日落色' },
          { class: 'bg-gradient-to-b from-slate-900 to-slate-700', label: '深色渐变' },
          { class: 'bg-gradient-to-r from-green-400 to-blue-500', label: '极光色' },
        ],
        preview: (cls) => (
          <div className={`${cls} w-full h-16 rounded flex items-center justify-center text-white font-bold shadow-sm`}>
            Gradient
          </div>
        )
      }
    ]
  },
  {
    id: 'spacing',
    name: '尺寸与间距 (Sizing)',
    icon: <Box className="w-5 h-5" />,
    description: 'Width, Height, Padding, Margin',
    items: [
      {
        title: '宽度 (Width)',
        description: '元素宽度控制',
        examples: [
          { class: 'w-full', label: '100%' },
          { class: 'w-1/2', label: '50%' },
          { class: 'w-screen', label: '视口宽度' },
          { class: 'max-w-md', label: '最大宽度 MD' },
        ],
        preview: (cls) => (
          <div className="w-full bg-slate-200 dark:bg-slate-600 h-8 rounded overflow-hidden">
            <div className={`h-full bg-indigo-500 text-white text-[10px] flex items-center justify-center ${cls === 'w-screen' ? 'w-full' : cls}`}>
              {cls}
            </div>
          </div>
        )
      },
      {
        title: '内边距 (Padding)',
        description: '元素内部的空间',
        examples: [
          { class: 'p-2', label: 'P-2 (0.5rem)' },
          { class: 'p-4', label: 'P-4 (1rem)' },
          { class: 'px-4', label: '水平 Px-4' },
          { class: 'py-4', label: '垂直 Py-4' },
        ],
        preview: (cls) => (
          <div className="bg-slate-200 dark:bg-slate-600 border border-slate-300 dark:border-slate-500 inline-block rounded">
            <div className={`${cls} bg-amber-400 text-amber-900 text-xs font-bold`}>内容</div>
          </div>
        )
      },
      {
        title: '圆角 (Border Radius)',
        description: '控制元素边角的圆润程度',
        examples: [
          { class: 'rounded', label: '小圆角' },
          { class: 'rounded-md', label: '中圆角' },
          { class: 'rounded-lg', label: '大圆角' },
          { class: 'rounded-full', label: '全圆 (胶囊)' },
        ],
        preview: (cls) => (
          <div className={`${cls} w-16 h-16 bg-purple-500 shadow-sm flex items-center justify-center text-white text-xs`}>
            Shape
          </div>
        )
      }
    ]
  },
  {
    id: 'effects',
    name: '效果与滤镜 (Effects)',
    icon: <Zap className="w-5 h-5" />,
    description: 'Shadow, Opacity, Blur, Backdrop',
    items: [
      {
        title: '阴影 (Box Shadow)',
        description: '增加元素的层次感',
        examples: [
          { class: 'shadow-sm', label: '小阴影' },
          { class: 'shadow', label: '默认' },
          { class: 'shadow-lg', label: '大阴影' },
          { class: 'shadow-2xl', label: '巨型阴影' },
        ],
        preview: (cls) => (
          <div className={`${cls} w-16 h-16 bg-white dark:bg-slate-700 rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-300 text-xs`}>
            Card
          </div>
        )
      },
      {
        title: '背景模糊 (Backdrop Blur)',
        description: '毛玻璃效果 (需配合 bg-opacity)',
        examples: [
          { class: 'backdrop-blur-sm', label: '轻微' },
          { class: 'backdrop-blur', label: '默认' },
          { class: 'backdrop-blur-md', label: '中等' },
          { class: 'backdrop-blur-xl', label: '重度' },
        ],
        preview: (cls) => (
          <div className="relative w-full h-20 bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center overflow-hidden rounded">
             <div className="absolute inset-0 flex items-center justify-center text-white/50 text-4xl font-bold">TEXT</div>
             <div className={`${cls} bg-white/30 w-full h-10 absolute bottom-0 flex items-center justify-center text-white text-xs font-medium`}>
               Glass Effect
             </div>
          </div>
        )
      }
    ]
  },
  {
    id: 'interactivity',
    name: '交互 (Interactivity)',
    icon: <MousePointer2 className="w-5 h-5" />,
    description: 'Hover, Focus, Active, Cursor',
    items: [
      {
        title: '状态 (States)',
        description: '不同状态下的样式',
        examples: [
          { class: 'hover:bg-blue-600', label: 'Hover (悬停)' },
          { class: 'active:scale-95', label: 'Active (按下)' },
          { class: 'focus:ring-2', label: 'Focus (聚焦)' },
          { class: 'group-hover:text-red-500', label: 'Group Hover' },
        ],
        preview: (cls) => {
           if (cls.includes('group')) return (
             <div className="group p-2 border border-slate-200 dark:border-slate-600 rounded hover:border-red-300 cursor-pointer text-center bg-white dark:bg-slate-700">
                <span className="text-xs text-slate-400 dark:text-slate-500 group-hover:text-red-500">Hover Group</span>
             </div>
           );
           if (cls.includes('focus')) return (
             <input type="text" placeholder="Click me" className={`w-full text-xs p-1 border border-slate-200 dark:border-slate-600 rounded outline-none bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 ${cls} focus:border-blue-500`} />
           );
           return (
             <div className={`w-full h-10 bg-blue-500 text-white flex items-center justify-center rounded cursor-pointer transition-all ${cls}`}>
               Interact
             </div>
           );
        }
      },
      {
        title: '光标样式 (Cursor)',
        description: '鼠标指针样式',
        examples: [
          { class: 'cursor-pointer', label: '手型' },
          { class: 'cursor-not-allowed', label: '禁止' },
          { class: 'cursor-wait', label: '等待' },
          { class: 'cursor-move', label: '移动' },
        ],
        preview: (cls) => (
          <div className={`${cls} w-full h-12 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 flex items-center justify-center rounded text-slate-600 dark:text-slate-300`}>
            Hover here
          </div>
        )
      }
    ]
  },
  {
    id: 'advanced',
    name: '高级特效 (Advanced)',
    icon: <Wand2 className="w-5 h-5" />,
    description: 'Filters, Mix Blend, Aspect Ratio',
    items: [
      {
        title: '滤镜 (Filters)',
        description: '类似图像处理软件的效果',
        examples: [
          { class: 'blur-sm', label: '轻微模糊' },
          { class: 'brightness-125', label: '增亮' },
          { class: 'grayscale', label: '黑白' },
          { class: 'sepia', label: '复古 (Sepia)' },
        ],
        preview: (cls) => (
          <div className="relative w-16 h-16 overflow-hidden rounded-lg">
             <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500"></div>
             <div className={`absolute inset-0 ${cls}`}></div>
          </div>
        )
      },
      {
        title: '混合模式 (Mix Blend)',
        description: '元素与其背景如何混合',
        examples: [
          { class: 'mix-blend-multiply', label: '正片叠底' },
          { class: 'mix-blend-screen', label: '滤色' },
          { class: 'mix-blend-overlay', label: '覆盖' },
          { class: 'mix-blend-difference', label: '差值' },
        ],
        preview: (cls) => (
          <div className="relative w-full h-16 bg-slate-200 dark:bg-slate-600 rounded overflow-hidden flex items-center justify-center">
             <div className="absolute w-8 h-8 bg-red-500 rounded-full left-1/3 opacity-80"></div>
             <div className={`absolute w-8 h-8 bg-blue-500 rounded-full right-1/3 opacity-80 ${cls}`}></div>
          </div>
        )
      },
      {
        title: '长宽比 (Aspect Ratio)',
        description: '控制图片或视频的比例',
        examples: [
          { class: 'aspect-video', label: '16:9 (Video)' },
          { class: 'aspect-square', label: '1:1 (Square)' },
          { class: 'aspect-[4/3]', label: '4:3' },
          { class: 'aspect-[2/1]', label: '2:1' },
        ],
        preview: (cls) => (
          <div className={`${cls} w-full bg-slate-800 dark:bg-slate-700 rounded flex items-center justify-center text-slate-400 dark:text-slate-300 text-xs border border-slate-600 dark:border-slate-500`}>
            Ratio
          </div>
        )
      }
    ]
  },
  {
    id: 'animation',
    name: '动画与变换 (Anim)',
    icon: <PlayCircle className="w-5 h-5" />,
    description: 'Animate, Transform, Rotate',
    items: [
      {
        title: '原生动画 (Animation)',
        description: 'Tailwind 内置的关键帧动画',
        examples: [
          { class: 'animate-spin', label: '旋转' },
          { class: 'animate-pulse', label: '脉冲 (骨架屏)' },
          { class: 'animate-bounce', label: '弹跳' },
          { class: 'animate-ping', label: '雷达扩散' },
        ],
        preview: (cls) => (
          <div className="flex items-center justify-center w-full h-16">
            <div className={`w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-white text-xs ${cls}`}>
              {cls.includes('spin') ? '↻' : '●'}
            </div>
          </div>
        )
      },
      {
        title: '变换 (Transform)',
        description: '旋转、缩放与倾斜',
        examples: [
          { class: 'scale-75', label: '缩小' },
          { class: 'scale-125', label: '放大' },
          { class: 'rotate-45', label: '旋转 45°' },
          { class: '-skew-x-12', label: '倾斜' },
        ],
        preview: (cls) => (
          <div className="flex items-center justify-center w-full h-16 overflow-hidden">
             <div className={`w-10 h-10 bg-teal-500 rounded flex items-center justify-center text-white text-xs transition-transform duration-500 hover:scale-100 ${cls}`}>
               Box
             </div>
          </div>
        )
      }
    ]
  },
  {
    id: 'protips',
    name: 'Pro 技巧 (Pro Tips)',
    icon: <Star className="w-5 h-5" />,
    description: 'Gradient Text, Peer, Line Clamp',
    items: [
      {
        title: '高级文本效果',
        description: '文字渐变与修饰',
        examples: [
          { class: 'bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500', label: '文字渐变' },
          { class: 'decoration-wavy underline decoration-pink-500', label: '波浪下划线' },
          { class: 'line-clamp-2', label: '多行截断' },
          { class: 'capitalize', label: '首字母大写' },
        ],
        preview: (cls) => {
          if (cls.includes('line-clamp')) {
            return (
              <div className="w-full bg-white dark:bg-slate-700 p-2 rounded border border-slate-200 dark:border-slate-600 text-xs text-slate-500 dark:text-slate-400">
                <p className={cls}>这是一段很长的文本，用来测试行数限制功能。当文本超过指定的行数时，它会自动显示省略号...后面的内容将被隐藏。</p>
              </div>
            )
          }
          return (
             <div className="flex items-center justify-center w-full h-16 bg-white dark:bg-slate-700 rounded border border-slate-200 dark:border-slate-600">
                <span className={`text-lg font-bold ${cls}`}>Amazing Text</span>
             </div>
          )
        }
      },
      {
        title: '兄弟选择器 (Peer)',
        description: '根据兄弟元素状态改变样式',
        examples: [
          { class: 'peer', label: 'Peer (源)' },
          { class: 'peer-focus:text-blue-500', label: 'Peer Focus' },
          { class: 'peer-checked:bg-blue-500', label: 'Peer Checked' },
          { class: 'peer-disabled:opacity-50', label: 'Peer Disabled' },
        ],
        preview: (cls) => {
           if (cls.includes('checked')) {
             return (
               <div className="flex items-center gap-2">
                 <input type="checkbox" className="peer" />
                 <div className={`w-4 h-4 rounded border border-slate-300 dark:border-slate-600 bg-slate-200 dark:bg-slate-600 ${cls}`}></div>
                 <span className="text-xs text-slate-400 dark:text-slate-500">点击 Checkbox</span>
               </div>
             )
           }
           return (
             <div className="w-full px-2">
               <input type="text" placeholder="Click here" className="peer w-full text-xs border border-slate-200 dark:border-slate-600 p-1 rounded outline-none bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:border-blue-500" />
               <p className={`text-[10px] text-slate-400 dark:text-slate-500 mt-1 transition-colors ${cls === 'peer' ? '' : cls}`}>
                 {cls === 'peer' ? '我是兄弟元素' : 'Label 会变色'}
               </p>
             </div>
           )
        }
      },
      {
        title: '任意值 (Arbitrary)',
        description: 'JIT 模式自定义写法',
        examples: [
          { class: 'w-[80%]', label: '自定义宽' },
          { class: 'bg-[#bada55]', label: 'Hex 颜色' },
          { class: 'top-[17px]', label: '精确位置' },
          { class: 'grid-cols-[1fr_2fr]', label: '复杂网格' },
        ],
        preview: (cls) => (
          <div className="w-full h-16 flex items-center justify-center bg-slate-50 dark:bg-slate-700 rounded relative border border-slate-200 dark:border-slate-600">
            {cls.includes('grid') ? (
               <div className={`grid ${cls} w-full h-full gap-1 p-1`}>
                 <div className="bg-blue-200 dark:bg-blue-700 rounded"></div>
                 <div className="bg-blue-400 dark:bg-blue-500 rounded"></div>
               </div>
            ) : (
               <div className={`h-8 bg-slate-800 dark:bg-slate-600 text-white flex items-center justify-center rounded text-[10px] ${cls.includes('bg-[') ? cls : 'bg-slate-800 dark:bg-slate-600 ' + (cls.includes('top') ? 'absolute ' + cls : cls)} ${cls.includes('w-[') ? '' : 'w-20'}`}>
                  Custom
               </div>
            )}
          </div>
        )
      },
      {
        title: '空间与分割 (Space & Divide)',
        description: '快速处理子元素间距',
        examples: [
          { class: 'space-x-4', label: '水平间距' },
          { class: 'space-y-2', label: '垂直间距' },
          { class: 'divide-y', label: '垂直分割线' },
          { class: 'divide-x', label: '水平分割线' },
        ],
        preview: (cls) => (
          <div className={`${cls} border border-slate-200 dark:border-slate-600 rounded bg-white dark:bg-slate-700 flex ${cls.includes('y') ? 'flex-col' : 'flex-row'} p-2`}>
            <div className="bg-slate-100 dark:bg-slate-600 p-1 text-[10px] text-slate-700 dark:text-slate-300">Item 1</div>
            <div className="bg-slate-100 dark:bg-slate-600 p-1 text-[10px] text-slate-700 dark:text-slate-300">Item 2</div>
            <div className="bg-slate-100 dark:bg-slate-600 p-1 text-[10px] text-slate-700 dark:text-slate-300">Item 3</div>
          </div>
        )
      }
    ]
  }
];

// --- 组件 ---

const Toast = ({ message, show, onClose }) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 2000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-slate-800 dark:bg-slate-700 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-bounce-in z-50">
      <Check className="w-4 h-4 text-green-400" />
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
};

const ClassCard = ({ classNameCode, label, preview, onCopy, t }) => {
  return (
    <div
      className="group relative flex flex-col items-center bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-md dark:hover:shadow-lg transition-all cursor-pointer"
      onClick={() => onCopy(classNameCode)}
    >
      <div className="w-full h-24 mb-3 flex items-center justify-center bg-slate-50/50 dark:bg-slate-700/50 rounded overflow-hidden">
        {preview ? preview(classNameCode) : <div className={classNameCode}>Preview</div>}
      </div>
      <div className="w-full flex justify-between items-center border-t border-slate-100 dark:border-slate-700 pt-3">
        <div className="flex flex-col overflow-hidden">
          <code className="text-sm font-bold text-blue-600 dark:text-blue-400 truncate mr-2" title={classNameCode}>{classNameCode}</code>
          <span className="text-xs text-slate-500 dark:text-slate-400 truncate">{label}</span>
        </div>
        <button className="text-slate-300 dark:text-slate-600 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-1">
          <Copy className="w-4 h-4" />
        </button>
      </div>
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-[10px] px-1.5 py-0.5 rounded font-medium">
        {t.common.clickToCopy}
      </div>
    </div>
  );
};

const Section = ({ category, onCopy, t }) => {
  return (
    <div id={category.id} className="mb-12 scroll-mt-24">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200 dark:border-slate-700">
        <div className="p-2 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-lg">
          {category.icon}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{category.name}</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">{category.description}</p>
        </div>
      </div>

      <div className="space-y-8">
        {category.items.map((group, index) => (
          <div key={index}>
            <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
              {group.title}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 ml-3.5">{group.description}</p>
            {/* 修改 Grid 布局，增加 xl 和 2xl 的支持，让其在宽屏下显示更多列 */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
              {group.examples.map((ex, i) => (
                <ClassCard 
                  key={i} 
                  classNameCode={ex.class} 
                  label={ex.label} 
                  preview={group.preview} 
                  onCopy={onCopy}
                  t={t}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const { t, language } = useLanguage();
  const { theme } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('layout');
  const [toast, setToast] = useState({ show: false, message: '' });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // 根据语言生成翻译后的 categories
  const translatedCategories = React.useMemo(() => {
    return categories.map(cat => {
      const catKey = cat.id;
      const catTranslation = t.categories[catKey];
      
      return {
        ...cat,
        name: catTranslation?.name || cat.name,
        description: catTranslation?.description || cat.description,
        items: cat.items.map((item) => {
          // 尝试通过 title 匹配翻译（使用原始中文 title 作为 key）
          // 如果找不到，则尝试通过索引匹配
          let itemTranslation = null;
          const itemTranslations = catTranslation?.items || {};
          
          // 先尝试通过 title 匹配（需要找到对应的 key）
          for (const key in itemTranslations) {
            const trans = itemTranslations[key];
            // 如果当前语言是中文，使用原始 title；如果是英文，尝试匹配
            if (language === 'zh') {
              // 中文模式下，如果翻译的 title 与原始 title 匹配，使用它
              if (trans.title === item.title) {
                itemTranslation = trans;
                break;
              }
            } else {
              // 英文模式下，尝试通过原始中文 title 找到对应的翻译
              // 这里需要手动映射，或者使用一个映射表
              // 暂时使用第一个匹配的翻译
              itemTranslation = trans;
              break;
            }
          }
          
          // 如果找不到，使用第一个可用的翻译（按顺序）
          if (!itemTranslation && Object.keys(itemTranslations).length > 0) {
            const firstKey = Object.keys(itemTranslations)[0];
            itemTranslation = itemTranslations[firstKey];
          }
          
          return {
            ...item,
            title: itemTranslation?.title || item.title,
            description: itemTranslation?.description || item.description,
            examples: item.examples.map(ex => {
              const exampleTranslation = itemTranslation?.examples?.[ex.class];
              return {
                ...ex,
                label: exampleTranslation || ex.label,
              };
            }),
          };
        }),
      };
    });
  }, [language, t]);

  // 处理复制 (修复了 Clipboard API 报错的问题)
  const handleCopy = (text) => {
    // 创建一个临时的 textarea 元素
    const textArea = document.createElement("textarea");
    textArea.value = text;
    
    // 确保它在屏幕外，不会影响视觉
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      // 尝试使用 execCommand 复制，这在 iframe 中通常更可靠
      const successful = document.execCommand('copy');
      if (successful) {
        setToast({ show: true, message: `${t.common.copied}: ${text}` });
      } else {
        console.error('Copy command failed.');
      }
    } catch (err) {
      console.error('Fallback: Oops, unable to copy', err);
    }
    
    // 清理 DOM
    document.body.removeChild(textArea);
  };

  // 过滤逻辑
  const filteredCategories = translatedCategories.map(cat => ({
    ...cat,
    items: cat.items.map(group => ({
      ...group,
      examples: group.examples.filter(ex => 
        ex.class.toLowerCase().includes(searchTerm.toLowerCase()) || 
        ex.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
        group.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })).filter(group => group.examples.length > 0)
  })).filter(cat => cat.items.length > 0);

  // 滚动监听，自动高亮侧边栏
  useEffect(() => {
    const handleScroll = () => {
      const sections = translatedCategories.map(cat => document.getElementById(cat.id));
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveTab(translatedCategories[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveTab(id);
      setIsMobileMenuOpen(false);
    }
  };

  // 处理分享功能
  const handleShare = async () => {
    const url = window.location.href;
    const title = language === 'zh' ? 'Tailwind CSS 速查表' : 'Tailwind CSS Cheatsheet';
    const text = language === 'zh' 
      ? '发现一个超好用的 Tailwind CSS 速查表工具，包含所有常用类名和实时预览！'
      : 'Check out this amazing Tailwind CSS cheatsheet tool with all common classes and live previews!';

    // 检查是否支持 Web Share API（移动端）
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url,
        });
        setToast({ show: true, message: t.common.shareSuccess });
      } catch (err) {
        // 用户取消分享
        if (err.name !== 'AbortError') {
          console.error('分享失败:', err);
        }
      }
    } else {
      // 桌面端：复制链接到剪贴板
      handleCopy(url);
      setToast({ show: true, message: t.common.linkCopied });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans text-slate-900 dark:text-slate-100">
      <style>{`
        .bg-checkered {
          background-color: #ffffff;
          background-image: linear-gradient(45deg, #f1f5f9 25%, transparent 25%), 
                            linear-gradient(-45deg, #f1f5f9 25%, transparent 25%), 
                            linear-gradient(45deg, transparent 75%, #f1f5f9 75%), 
                            linear-gradient(-45deg, transparent 75%, #f1f5f9 75%);
          background-size: 20px 20px;
          background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
        }
        .dark .bg-checkered {
          background-color: #1e293b;
          background-image: linear-gradient(45deg, #334155 25%, transparent 25%), 
                            linear-gradient(-45deg, #334155 25%, transparent 25%), 
                            linear-gradient(45deg, transparent 75%, #334155 75%), 
                            linear-gradient(-45deg, transparent 75%, #334155 75%);
        }
      `}</style>

      {/* 顶部导航 - 修改 max-w-7xl 为 w-full 并在超大屏限制 max-w-[1920px] */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="w-full max-w-[1920px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0">
             <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg">
                T
             </div>
             <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600 hidden sm:block">
               {t.nav.title}
             </h1>
          </div>

          <div className="flex-1 max-w-2xl relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              placeholder={t.common.search}
              className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-transparent focus:bg-white dark:focus:bg-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-full text-sm transition-all outline-none text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageSwitcher />
            <button
              className="hidden sm:flex items-center gap-2 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-sm font-medium"
              onClick={handleShare}
              title={t.common.share}
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden lg:inline">{t.common.share}</span>
            </button>
            
          <button
            className="md:hidden p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
          </div>
        </div>
      </header>

      {/* 主布局容器 - 修改 max-w-7xl 为 w-full，增加 px-6 */}
      <div className="w-full max-w-[1920px] mx-auto flex pt-6 px-6 gap-8">
        
        {/* 侧边栏导航 (Desktop) */}
        <aside className="hidden md:block w-64 shrink-0 sticky top-24 h-[calc(100vh-8rem)] overflow-y-auto pr-2">
          <nav className="space-y-1">
            <div className="px-3 py-2 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
              {t.nav.categories}
            </div>
            {translatedCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => scrollToSection(cat.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === cat.id
                    ? 'bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {React.cloneElement(cat.icon, { className: `w-4 h-4 ${activeTab === cat.id ? 'text-blue-500 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500'}` })}
                {cat.name.split(' ')[0]}
              </button>
            ))}
          </nav>

          <div className="mt-8 p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl text-white dark:from-indigo-600 dark:to-purple-700">
            <h4 className="font-bold text-sm mb-1">{t.tips.title}</h4>
            <p className="text-xs text-indigo-100 dark:text-indigo-200 mb-3">
              {language === 'zh' ? (
                <>使用 <code className="bg-white/20 dark:bg-white/30 px-1 rounded">peer</code> 类可以根据兄弟元素的状态（如 hover 或 focus）来设置样式，非常适合表单交互。</>
              ) : (
                <>Use the <code className="bg-white/20 dark:bg-white/30 px-1 rounded">peer</code> class to set styles based on sibling element states (like hover or focus), perfect for form interactions.</>
              )}
            </p>
          </div>
        </aside>

        {/* 移动端菜单 */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-30 bg-slate-900/50 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="absolute right-0 top-16 w-64 bg-white dark:bg-slate-800 h-[calc(100vh-4rem)] shadow-xl p-4 overflow-y-auto" onClick={e => e.stopPropagation()}>
               <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">{language === 'zh' ? '导航' : 'Navigation'}</div>
               <nav className="space-y-2">
                {translatedCategories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => scrollToSection(cat.id)}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium ${
                      activeTab === cat.id ? 'bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300' : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {cat.icon}
                    {cat.name}
                  </button>
                ))}
               </nav>
            </div>
          </div>
        )}

        {/* 主内容区域 */}
        <main className="flex-1 min-w-0 pb-20">
          {filteredCategories.length > 0 ? (
            filteredCategories.map(cat => (
              <Section key={cat.id} category={cat} onCopy={handleCopy} t={t} />
            ))
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-slate-300 dark:text-slate-600" />
              </div>
              <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">{t.common.notFound}</h3>
              <p className="text-slate-500 dark:text-slate-400">{t.common.trySearch}</p>
            </div>
          )}
        </main>

      </div>
      
      {/* 全局提示 Toast */}
      <Toast 
        show={toast.show} 
        message={toast.message} 
        onClose={() => setToast({ ...toast, show: false })} 
      />
    </div>
  );
}