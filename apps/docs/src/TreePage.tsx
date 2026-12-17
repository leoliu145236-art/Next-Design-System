import { useMemo, useState } from 'react';
import { Button, ConfigProvider, Input, Switch, Tree } from 'antd';
import type { TreeDataNode, TreeProps } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import shared from './DividerPage.module.css';
import styles from './TreePage.module.css';

const deviceTree: TreeDataNode[] = [
  {
    title: '华东区域',
    key: 'east',
    children: [
      {
        title: '上海冷库',
        key: 'shanghai',
        children: [
          { title: '冷库网关 A-01', key: 'a01', isLeaf: true },
          { title: '冷库网关 A-02', key: 'a02', isLeaf: true },
        ],
      },
      {
        title: '杭州门店',
        key: 'hangzhou',
        children: [{ title: '冷柜网关 B-01', key: 'b01', isLeaf: true }],
      },
    ],
  },
  {
    title: '华南区域',
    key: 'south',
    children: [
      {
        title: '深圳展示中心',
        key: 'shenzhen',
        children: [{ title: '展示柜网关 C-01', key: 'c01', isLeaf: true }],
      },
    ],
  },
];

const dragInitial: TreeDataNode[] = [
  {
    title: '上海冷库',
    key: 'drag-root',
    children: [
      { title: '冷库网关 A-01', key: 'drag-a01', isLeaf: true },
      { title: '冷库网关 A-02', key: 'drag-a02', isLeaf: true },
      { title: '机组网关 C-01', key: 'drag-c01', isLeaf: true },
    ],
  },
];

const asyncInitial: TreeDataNode[] = [
  { title: '华东区域', key: 'async-east', isLeaf: false },
  { title: '华南区域', key: 'async-south', isLeaf: false },
];

const directoryData: TreeDataNode[] = [
  {
    title: '设备档案',
    key: 'dir-root',
    children: [
      {
        title: '上海冷库',
        key: 'dir-shanghai',
        children: [
          { title: '冷库网关 A-01', key: 'dir-a01', isLeaf: true },
          { title: '巡检记录.pdf', key: 'dir-report', isLeaf: true },
        ],
      },
      {
        title: '杭州门店',
        key: 'dir-hangzhou',
        children: [{ title: '冷柜网关 B-01', key: 'dir-b01', isLeaf: true }],
      },
    ],
  },
];

function findPath(nodes: TreeDataNode[], key: string, parents: string[] = []): string[] {
  for (const node of nodes) {
    const path = [...parents, String(node.title)];
    if (String(node.key) === key) return path;
    const childPath = findPath(node.children ?? [], key, path);
    if (childPath.length) return childPath;
  }
  return [];
}

function moveNode(
  data: TreeDataNode[],
  dragKey: string,
  dropKey: string,
  dropToGap: boolean,
  after: boolean,
) {
  const next = structuredClone(data);
  let moving: TreeDataNode | undefined;
  const remove = (nodes: TreeDataNode[]) => {
    for (let index = 0; index < nodes.length; index += 1) {
      const node = nodes[index];
      if (!node) continue;
      if (String(node.key) === dragKey) {
        moving = nodes.splice(index, 1)[0];
        return;
      }
      if (node.children) remove(node.children);
      if (moving) return;
    }
  };
  remove(next);
  if (!moving) return data;
  const dragged = moving;
  const insert = (nodes: TreeDataNode[]): boolean => {
    for (let index = 0; index < nodes.length; index += 1) {
      const node = nodes[index];
      if (!node) continue;
      if (String(node.key) === dropKey) {
        if (dropToGap) nodes.splice(index + (after ? 1 : 0), 0, dragged);
        else node.children = [dragged, ...(node.children ?? [])];
        return true;
      }
      if (node.children && insert(node.children)) return true;
    }
    return false;
  };
  return insert(next) ? next : data;
}

const usageCode = `import { useState } from 'react';
import { Tree } from 'antd';
import type { TreeDataNode } from 'antd';

const treeData: TreeDataNode[] = [
  { title: '华东区域', key: 'east', children: [
    { title: '冷库网关 A-01', key: 'a01', isLeaf: true },
  ] },
];

function DeviceTree() {
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
  return <Tree treeData={treeData} blockNode showLine
    defaultExpandAll selectedKeys={selectedKeys}
    onSelect={(keys) => setSelectedKeys(keys)} />;
}

// 拖动时使用 draggable + onDrop 更新 treeData。
// 远端子节点使用 loadData，目录使用 Tree.DirectoryTree。`;

export default function TreePage() {
  const [selectedKey, setSelectedKey] = useState('a01');
  const [checkable, setCheckable] = useState(false);
  const [checkedKeys, setCheckedKeys] = useState<React.Key[]>([]);
  const [dragData, setDragData] = useState(dragInitial);
  const [dragMessage, setDragMessage] = useState('拖动节点调整设备顺序。');
  const [asyncData, setAsyncData] = useState(asyncInitial);
  const [asyncVersion, setAsyncVersion] = useState(0);
  const [query, setQuery] = useState('');
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>(['east', 'shanghai']);
  const [autoExpandParent, setAutoExpandParent] = useState(false);
  const [showLine, setShowLine] = useState(true);
  const [directoryKey, setDirectoryKey] = useState('dir-a01');

  const readColor = (name: string) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const treeTheme = {
    token: {
      colorPrimary: readColor('--color-primary'),
      colorText: readColor('--color-text'),
      colorTextSecondary: readColor('--color-text-secondary'),
      colorBgContainer: readColor('--color-bg-container'),
      colorBorderSecondary: readColor('--color-border-secondary'),
    },
    components: {
      Tree: {
        nodeHoverBg: readColor('--color-fill-tertiary'),
        nodeSelectedBg: readColor('--color-primary-bg'),
        nodeSelectedColor: readColor('--color-text'),
        directoryNodeSelectedBg: readColor('--color-primary'),
        directoryNodeSelectedColor: readColor('--color-icon-inverse'),
      },
    },
  };

  const searchMatches = useMemo(() => {
    const matches: string[] = [];
    const ancestors = new Set<React.Key>();
    const visit = (nodes: TreeDataNode[], parents: React.Key[]) => {
      for (const node of nodes) {
        if (String(node.title).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())) {
          matches.push(String(node.key));
          parents.forEach((key) => ancestors.add(key));
        }
        visit(node.children ?? [], [...parents, node.key]);
      }
    };
    if (query.trim()) visit(deviceTree, []);
    return { matches, ancestors: [...ancestors] };
  }, [query]);

  const onDrop: TreeProps['onDrop'] = (info) => {
    const dragKey = String(info.dragNode.key);
    const dropKey = String(info.node.key);
    if (dragKey === dropKey) return;
    const position = info.node.pos.split('-');
    const relativePosition = info.dropPosition - Number(position[position.length - 1]);
    setDragData((current) =>
      moveNode(current, dragKey, dropKey, info.dropToGap, relativePosition > 0),
    );
    setDragMessage(`已移动「${String(info.dragNode.title)}」。`);
  };

  const loadData: TreeProps['loadData'] = (node) =>
    new Promise<void>((resolve) => {
      window.setTimeout(() => {
        setAsyncData((current) =>
          current.map((region) =>
            String(region.key) === String(node.key)
              ? {
                  ...region,
                  children:
                    region.key === 'async-east'
                      ? [
                          { title: '上海冷库', key: 'async-shanghai', isLeaf: true },
                          { title: '杭州门店', key: 'async-hangzhou', isLeaf: true },
                        ]
                      : [{ title: '深圳展示中心', key: 'async-shenzhen', isLeaf: true }],
                }
              : region,
          ),
        );
        resolve();
      }, 500);
    });

  return (
    <ConfigProvider locale={zhCN} theme={treeTheme}>
      <div className={`${shared.page} ${styles.page}`}>
        <section className="section" id="use-cases">
          <h2>使用场景</h2>
          <p className="sectionLead">
            树形控件用于展开和操作层级数据，让用户在区域、项目与设备之间定位对象。
          </p>
          <div className={shared.cards}>
            <article>
              <h3>设备目录</h3>
              <p>按区域和项目组织设备，展开节点查看下级对象。</p>
            </article>
            <article>
              <h3>组织与权限</h3>
              <p>选择部门或人员；需要批量授权时开启复选框。</p>
            </article>
            <article>
              <h3>文件与资料</h3>
              <p>按文件夹浏览档案，使用目录树区分文件夹和文件。</p>
            </article>
          </div>
          <p className={shared.note}>
            节点多时配合搜索或按需加载；只有明确支持调整层级或顺序的业务才开启拖动。
          </p>
        </section>

        <section className="section" id="interactive">
          <h2>交互示例</h2>
          <p className="sectionLead">展开区域与项目，选择设备；开启复选框可同时勾选多个节点。</p>
          <div className={styles.demo}>
            <div className={styles.toolbar}>
              <span>设备层级</span>
              <div className={styles.toggle}>
                多选节点{' '}
                <Switch
                  aria-label="多选节点"
                  size="small"
                  checked={checkable}
                  onChange={setCheckable}
                />
              </div>
            </div>
            <Tree
              treeData={deviceTree}
              defaultExpandedKeys={['east', 'shanghai']}
              blockNode
              selectedKeys={[selectedKey]}
              onSelect={(keys) => setSelectedKey(String(keys[0] ?? ''))}
              checkable={checkable}
              checkedKeys={checkedKeys}
              onCheck={(keys) => setCheckedKeys(Array.isArray(keys) ? keys : keys.checked)}
            />
            <p className={styles.feedback} aria-live="polite">
              {checkable
                ? `已勾选 ${checkedKeys.length} 个节点`
                : `当前选择：${findPath(deviceTree, selectedKey).join(' / ') || '未选择'}`}
            </p>
          </div>
        </section>

        <section className="section" id="variants">
          <h2>状态与变体</h2>
          <p className="sectionLead">
            根据层级数据的规模与操作方式选择拖动、异步加载、搜索、连接线或目录形态。
          </p>
          <div className={styles.variants}>
            <article>
              <h3>拖动示例</h3>
              <p>拖动设备节点调整顺序，放下后立即更新树结构。</p>
              <Tree
                treeData={dragData}
                defaultExpandAll
                draggable={{ nodeDraggable: (node) => Boolean(node.isLeaf) }}
                allowDrop={({ dropNode, dropPosition }) =>
                  Boolean(dropNode.isLeaf) && dropPosition !== 0
                }
                blockNode
                onDrop={onDrop}
              />
              <p className={styles.feedback} aria-live="polite">
                {dragMessage}
              </p>
            </article>
            <article>
              <h3>异步数据加载</h3>
              <p>区域节点展开时才加载下级项目；加载完成后保留展开状态。</p>
              <Tree key={asyncVersion} treeData={asyncData} loadData={loadData} blockNode />
              <Button
                size="small"
                onClick={() => {
                  setAsyncData(asyncInitial);
                  setAsyncVersion((version) => version + 1);
                }}
              >
                重置加载
              </Button>
            </article>
            <article>
              <h3>带搜索</h3>
              <p>输入设备或项目名称，自动展开匹配路径并突出关键词。</p>
              <Input.Search
                allowClear
                aria-label="搜索树节点"
                placeholder="搜索区域、项目或设备"
                value={query}
                onChange={(event) => {
                  const next = event.target.value;
                  setQuery(next);
                  setExpandedKeys(
                    next.trim() ? searchAncestors(deviceTree, next) : ['east', 'shanghai'],
                  );
                  setAutoExpandParent(Boolean(next.trim()));
                }}
              />
              <Tree
                treeData={deviceTree}
                blockNode
                expandedKeys={expandedKeys}
                autoExpandParent={autoExpandParent}
                onExpand={(keys) => {
                  setExpandedKeys(keys);
                  setAutoExpandParent(false);
                }}
                titleRender={(node) => highlightTitle(String(node.title), query)}
              />
              <p className={styles.feedback} aria-live="polite">
                {query.trim()
                  ? `匹配 ${searchMatches.matches.length} 个节点`
                  : '输入关键词开始搜索'}
              </p>
            </article>
            <article>
              <h3>连接线</h3>
              <p>连接线强化父子关系，适合层级较深的组织或设备目录。</p>
              <div className={styles.toggle}>
                显示连接线{' '}
                <Switch
                  aria-label="显示连接线"
                  size="small"
                  checked={showLine}
                  onChange={setShowLine}
                />
              </div>
              <Tree
                treeData={deviceTree}
                defaultExpandedKeys={['east', 'shanghai']}
                showLine={showLine}
                blockNode
              />
            </article>
            <article>
              <h3>目录</h3>
              <p>文件夹与文件使用不同图标，点击目录展开并选择对象。</p>
              <Tree.DirectoryTree
                treeData={directoryData}
                defaultExpandAll
                expandAction="click"
                blockNode
                selectedKeys={[directoryKey]}
                onSelect={(keys) => setDirectoryKey(String(keys[0] ?? ''))}
              />
              <p className={styles.feedback}>
                当前路径：{findPath(directoryData, directoryKey).join(' / ') || '未选择'}
              </p>
            </article>
          </div>
        </section>

        <section className="section" id="tokens">
          <h2>Token</h2>
          <p className="sectionLead">
            节点反馈、目录选中态与层级尺寸使用语义 Token，并映射到 Ant Design Tree 组件 Token。
          </p>
          <div className={shared.tokens}>
            <div>
              <code>--color-fill-tertiary</code>
              <span>节点悬停背景</span>
              <code>nodeHoverBg</code>
            </div>
            <div>
              <code>--color-primary-bg</code>
              <span>普通节点选中背景</span>
              <code>nodeSelectedBg</code>
            </div>
            <div>
              <code>--color-text</code>
              <span>普通节点选中文字</span>
              <code>nodeSelectedColor</code>
            </div>
            <div>
              <code>--color-primary</code>
              <span>目录节点选中背景</span>
              <code>directoryNodeSelectedBg</code>
            </div>
            <div>
              <code>--color-icon-inverse</code>
              <span>目录节点选中文字</span>
              <code>directoryNodeSelectedColor</code>
            </div>
            <div>
              <code>--color-border-secondary</code>
              <span>树形连接线</span>
              <code>colorBorderSecondary</code>
            </div>
            <div>
              <code>--space-lg</code>
              <span>节点层级缩进 · 24px</span>
              <code>indentSize</code>
            </div>
          </div>
        </section>

        <section className="section" id="development">
          <h2>开发用法</h2>
          <p className="sectionLead">
            每个节点使用稳定且全树唯一的 key；拖动后更新数据，异步节点用 loadData 返回 Promise。
          </p>
          <pre className={shared.code}>
            <code>{usageCode}</code>
          </pre>
          <p className={shared.note}>
            搜索时保留匹配项的祖先路径；受控展开后同步 expandedKeys。目录形态使用
            Tree.DirectoryTree，连接线使用 showLine。
          </p>
        </section>
      </div>
    </ConfigProvider>
  );
}

function searchAncestors(nodes: TreeDataNode[], query: string) {
  const keys = new Set<React.Key>();
  const visit = (items: TreeDataNode[], parents: React.Key[]) => {
    for (const node of items) {
      if (String(node.title).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))
        parents.forEach((key) => keys.add(key));
      visit(node.children ?? [], [...parents, node.key]);
    }
  };
  visit(nodes, []);
  return [...keys];
}

function highlightTitle(title: string, query: string) {
  const index = title.toLocaleLowerCase().indexOf(query.trim().toLocaleLowerCase());
  if (!query.trim() || index < 0) return title;
  return (
    <>
      {title.slice(0, index)}
      <mark className={styles.match}>{title.slice(index, index + query.trim().length)}</mark>
      {title.slice(index + query.trim().length)}
    </>
  );
}
