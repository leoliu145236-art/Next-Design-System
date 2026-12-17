import { useState } from 'react';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Copy,
  Download,
  Upload,
  Check,
  X,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  House,
  Menu,
  Settings,
  Bell,
  CircleCheck,
  TriangleAlert,
  CircleX,
  Info,
  Monitor,
  Workflow,
  Database,
  SlidersHorizontal,
  RefreshCw,
  Filter,
} from './vendor/lucide/index.mjs';
import styles from './IconsPage.module.css';
import { shapeIcons } from './shape-icons';
import { layoutIcons } from './layout-icons';
import { fileIcons } from './file-icons';
import { arrowIcons } from './arrow-icons';

const icons = [
  { name: 'Search', label: '搜索', Icon: Search },
  { name: 'Plus', label: '新增', Icon: Plus },
  { name: 'Pencil', label: '编辑', Icon: Pencil },
  { name: 'Trash2', label: '删除', Icon: Trash2 },
  { name: 'Copy', label: '复制', Icon: Copy },
  { name: 'Download', label: '下载', Icon: Download },
  { name: 'Upload', label: '上传', Icon: Upload },
  { name: 'Check', label: '确认', Icon: Check },
  { name: 'X', label: '关闭', Icon: X },
  { name: 'ChevronRight', label: '下一级', Icon: ChevronRight },
  { name: 'ChevronDown', label: '展开', Icon: ChevronDown },
  { name: 'ArrowLeft', label: '返回', Icon: ArrowLeft },
  { name: 'ArrowRight', label: '前往', Icon: ArrowRight },
  { name: 'ExternalLink', label: '外链', Icon: ExternalLink },
  { name: 'House', label: '首页', Icon: House },
  { name: 'Menu', label: '菜单', Icon: Menu },
  { name: 'Settings', label: '设置', Icon: Settings },
  { name: 'Bell', label: '通知', Icon: Bell },
  { name: 'CircleCheck', label: '成功', Icon: CircleCheck },
  { name: 'TriangleAlert', label: '警告', Icon: TriangleAlert },
  { name: 'CircleX', label: '错误', Icon: CircleX },
  { name: 'Info', label: '提示', Icon: Info },
  { name: 'Monitor', label: '设备', Icon: Monitor },
  { name: 'Workflow', label: '流程', Icon: Workflow },
  { name: 'Database', label: '数据', Icon: Database },
  { name: 'SlidersHorizontal', label: '配置', Icon: SlidersHorizontal },
  { name: 'RefreshCw', label: '刷新', Icon: RefreshCw },
  { name: 'Filter', label: '筛选', Icon: Filter },
];

export function IconsPage() {
  const [query, setQuery] = useState('');
  const [copyMode, setCopyMode] = useState<'name' | 'svg'>('name');
  const [copyFeedback, setCopyFeedback] = useState('');
  async function copyIcon(name: string, button: HTMLButtonElement) {
    let content = name;
    if (copyMode === 'svg') {
      const original = button.querySelector('svg');
      if (!original) return;
      const svg = original.cloneNode(true) as SVGSVGElement;
      svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      svg.setAttribute('width', '24');
      svg.setAttribute('height', '24');
      svg.setAttribute('stroke', getComputedStyle(original).color);
      svg.removeAttribute('class');
      svg.removeAttribute('aria-hidden');
      content = svg.outerHTML;
    }
    try {
      await navigator.clipboard.writeText(content);

      setCopyFeedback(`已复制 ${name}${copyMode === 'svg' ? ' 的 SVG' : ' 组件名'}`);
    } catch {
      setCopyFeedback('复制失败，请检查浏览器的剪贴板权限后重试。');
    }
  }
  const normalize = (value: string) => value.toLowerCase().replace(/[\s_-]+/g, '');
  const keyword = normalize(query);
  const matches = (icon: { name: string; label: string }) =>
    normalize(icon.name).includes(keyword) || normalize(icon.label).includes(keyword);
  const commonResults = icons.filter(matches);
  const shapeResults = shapeIcons.filter(matches);
  const layoutResults = layoutIcons.filter(matches);
  const fileResults = fileIcons.filter(matches);
  const arrowResults = arrowIcons.filter(matches);
  const resultCount = new Set(
    [...commonResults, ...shapeResults, ...layoutResults, ...fileResults, ...arrowResults].map(
      (icon) => icon.name,
    ),
  ).size;
  return (
    <>
      <section id="icon-spec" className="section">
        <h2>图标规范</h2>
        <p className="sectionLead">
          统一使用 Lucide 线性图标。本页默认以 24 × 24px 展示，描边宽度为 2，颜色通过 currentColor
          继承。
        </p>
        <div className={styles.spec}>
          <Search className={styles.icon} strokeWidth={2} aria-hidden="true" />
          <div>
            <strong>24 × 24px · strokeWidth 2</strong>
            <p>
              <code>--icon-size-lg</code> · 页面入口、卡片与独立功能图标
            </p>
          </div>
        </div>
      </section>
      <search className={styles.searchArea} aria-label="图标检索">
        <label htmlFor="icon-search" className={styles.searchLabel}>
          搜索图标
        </label>
        <div className={styles.searchField}>
          <Search width={16} height={16} strokeWidth={2} aria-hidden="true" />
          <input
            id="icon-search"
            type="search"
            placeholder="搜索中文名称或组件名，如：圆形、Circle、circle-dashed"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setQuery('');
            }}
            aria-describedby="icon-search-status"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="清空图标搜索">
              <X width={16} height={16} strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>
        <output id="icon-search-status" className={styles.searchStatus}>
          {keyword ? `找到 ${resultCount} 个图标` : `共 ${resultCount} 个图标，支持中文与英文检索`}
          {keyword && resultCount === 0 && '，请尝试其他关键词。'}
        </output>
        <div className={styles.copyToolbar}>
          <label htmlFor="icon-copy-mode">点击图标复制</label>
          <select
            id="icon-copy-mode"
            value={copyMode}
            onChange={(event) => {
              setCopyMode(event.target.value as 'name' | 'svg');
              setCopyFeedback('');
            }}
          >
            <option value="name">组件名</option>
            <option value="svg">SVG</option>
          </select>
          <output className={styles.copyFeedback}>{copyFeedback}</output>
        </div>
      </search>
      <section id="icon-library" className="section">
        <h2>常用界面图标</h2>
        <div className={styles.grid}>
          {commonResults.length === 0 && (
            <p className={styles.empty}>常用界面图标中暂无匹配结果。</p>
          )}
          {commonResults.map(({ name, label, Icon }) => (
            <button
              type="button"
              className={styles.card}
              key={name}
              onClick={(event) => copyIcon(name, event.currentTarget)}
              aria-label={'复制 ' + name + (copyMode === 'svg' ? ' SVG' : ' 组件名')}
              title="点击复制"
            >
              <Icon className={styles.icon} strokeWidth={2} aria-hidden="true" />
              <span>{label}</span>
              <code>{name}</code>
            </button>
          ))}
        </div>
      </section>
      <section id="icon-shapes" className="section">
        <h2>
          形状图标 <span className={styles.count}>Shapes · {shapeResults.length}</span>
        </h2>
        <div className={styles.grid}>
          {shapeResults.length === 0 && <p className={styles.empty}>形状图标中暂无匹配结果。</p>}
          {shapeResults.map(({ name, label, Icon }) => (
            <button
              type="button"
              className={styles.card}
              key={name}
              onClick={(event) => copyIcon(name, event.currentTarget)}
              aria-label={'复制 ' + name + (copyMode === 'svg' ? ' SVG' : ' 组件名')}
              title="点击复制"
            >
              <Icon className={styles.icon} strokeWidth={2} aria-hidden="true" />
              <span>{label}</span>
              <code>{name}</code>
            </button>
          ))}
        </div>
      </section>
      <section id="icon-layout" className="section">
        <h2>
          布局图标 <span className={styles.count}>Layout · {layoutResults.length}</span>
        </h2>
        <div className={styles.grid}>
          {layoutResults.length === 0 && <p className={styles.empty}>布局图标中暂无匹配结果。</p>}
          {layoutResults.map(({ name, label, Icon }) => (
            <button
              type="button"
              className={styles.card}
              key={name}
              onClick={(event) => copyIcon(name, event.currentTarget)}
              aria-label={'复制 ' + name + (copyMode === 'svg' ? ' SVG' : ' 组件名')}
              title="点击复制"
            >
              <Icon className={styles.icon} strokeWidth={2} aria-hidden="true" />
              <span>{label}</span>
              <code>{name}</code>
            </button>
          ))}
        </div>
      </section>
      <section id="icon-files" className="section">
        <h2>
          文件图标 <span className={styles.count}>Files · {fileResults.length}</span>
        </h2>
        <div className={styles.grid}>
          {fileResults.length === 0 && <p className={styles.empty}>文件图标中暂无匹配结果。</p>}
          {fileResults.map(({ name, label, Icon }) => (
            <button
              type="button"
              className={styles.card}
              key={name}
              onClick={(event) => copyIcon(name, event.currentTarget)}
              aria-label={'复制 ' + name + (copyMode === 'svg' ? ' SVG' : ' 组件名')}
              title="点击复制"
            >
              <Icon className={styles.icon} strokeWidth={2} aria-hidden="true" />
              <span>{label}</span>
              <code>{name}</code>
            </button>
          ))}
        </div>
      </section>
      <section id="icon-arrows" className="section">
        <h2>
          箭头图标 <span className={styles.count}>Arrows · {arrowResults.length}</span>
        </h2>
        <div className={styles.grid}>
          {arrowResults.length === 0 && <p className={styles.empty}>箭头图标中暂无匹配结果。</p>}
          {arrowResults.map(({ name, label, Icon }) => (
            <button
              type="button"
              className={styles.card}
              key={name}
              onClick={(event) => copyIcon(name, event.currentTarget)}
              aria-label={'复制 ' + name + (copyMode === 'svg' ? ' SVG' : ' 组件名')}
              title="点击复制"
            >
              <Icon className={styles.icon} strokeWidth={2} aria-hidden="true" />
              <span>{label}</span>
              <code>{name}</code>
            </button>
          ))}
        </div>
      </section>
      <section id="icon-rules" className="section">
        <h2>使用规则</h2>
        <div className="guideline">
          <p>
            常规界面使用 16px 与 24px 两档尺寸。32px 高的按钮、输入框与紧凑导航使用 16px（
            <code>--icon-size-sm</code>）；本页图标库统一使用 24px（<code>--icon-size-lg</code>）。
          </p>
          <p>
            使用现有 --color-icon-* 语义颜色；图标与文字垂直居中，按钮图文间距使用
            --space-xs（8px）。
          </p>
          <p>
            纯图标按钮必须提供可访问名称，并按需提供文字提示；装饰图标使用
            aria-hidden。图标尺寸与按钮点击区域分别定义。
          </p>
        </div>
      </section>
    </>
  );
}
