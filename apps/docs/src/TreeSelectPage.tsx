import { useState } from 'react';
import { ConfigProvider, TreeSelect } from 'antd';
import type { TreeSelectProps } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import shared from './DividerPage.module.css';
import styles from './TreeSelectPage.module.css';

type TreeData = NonNullable<TreeSelectProps['treeData']>;

const treeData: TreeData = [
  {
    title: '华东区域',
    value: 'east',
    key: 'east',
    children: [
      {
        title: '上海项目',
        value: 'shanghai',
        key: 'shanghai',
        children: [
          { title: '冷库网关 A-01', value: 'gw-a01', key: 'gw-a01' },
          { title: '冷柜网关 A-02', value: 'gw-a02', key: 'gw-a02' },
        ],
      },
      {
        title: '杭州项目',
        value: 'hangzhou',
        key: 'hangzhou',
        children: [
          { title: '机组网关 B-01', value: 'gw-b01', key: 'gw-b01' },
          { title: '仓储网关 B-02', value: 'gw-b02', key: 'gw-b02', disabled: true },
        ],
      },
    ],
  },
  {
    title: '华南区域',
    value: 'south',
    key: 'south',
    children: [
      {
        title: '深圳项目',
        value: 'shenzhen',
        key: 'shenzhen',
        children: [{ title: '展示柜网关 C-01', value: 'gw-c01', key: 'gw-c01' }],
      },
    ],
  },
];

const code = `import { useState } from 'react';
import { ConfigProvider, TreeSelect } from 'antd';
import zhCN from 'antd/locale/zh_CN';

const treeData = [
  {
    title: '华东区域', value: 'east', key: 'east', children: [
      {
        title: '上海项目', value: 'shanghai', key: 'shanghai', children: [
          { title: '冷库网关 A-01', value: 'gw-a01', key: 'gw-a01' },
        ],
      },
    ],
  },
];

function DeviceTreeField() {
  const [value, setValue] = useState<string>();
  return (
    <ConfigProvider locale={zhCN}>
      <TreeSelect
        aria-label="设备"
        value={value}
        onChange={setValue}
        treeData={treeData}
        treeDefaultExpandAll
        showSearch
        treeNodeFilterProp="title"
        placeholder="请选择设备"
        allowClear
        style={{ width: '100%' }}
      />
    </ConfigProvider>
  );
}`;

export default function TreeSelectPage() {
  const [value, setValue] = useState<string>();
  const readColor = (name: string) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const treeSelectTheme = {
    colorPrimary: readColor('--color-primary'),
    colorPrimaryHover: readColor('--color-primary-hover'),
    colorPrimaryBg: readColor('--color-primary-bg'),
    colorPrimaryBgHover: readColor('--color-primary-bg-hover'),
    colorBorder: readColor('--input-border'),
    colorText: readColor('--color-text'),
    colorTextSecondary: readColor('--color-text-secondary'),
    colorBgContainer: readColor('--color-bg-container'),
    colorBgElevated: readColor('--color-bg-elevated'),
    controlItemBgHover: readColor('--color-fill-tertiary'),
    controlItemBgActive: readColor('--color-primary-bg'),
    controlHeight: 32,
    borderRadius: 8,
  };
  const selected = treeData
    .flatMap((region) => region.children ?? [])
    .flatMap((project) => project.children ?? [])
    .find((device) => device.value === value);

  return (
    <ConfigProvider locale={zhCN} theme={{ token: treeSelectTheme }}>
      <div className={`${shared.page} ${styles.page}`}>
        <section className="section" id="use-cases">
          <h2>使用场景</h2>
          <p className="sectionLead">
            当选项按区域、项目或组织逐层归属时，用树形结构帮助用户在层级中定位并选择。
          </p>
          <div className={shared.cards}>
            <article>
              <h3>组织与权限</h3>
              <p>按组织架构选择部门、成员或可访问的数据范围。</p>
            </article>
            <article>
              <h3>项目与设备</h3>
              <p>按区域和项目分组浏览设备，避免在扁平长列表中反复搜索。</p>
            </article>
            <article>
              <h3>分类筛选</h3>
              <p>在表单或筛选条件中选择一个或多个层级节点，提交稳定的节点标识。</p>
            </article>
          </div>
          <p className={shared.note}>
            层级很深或需要同时对照多列路径时，优先评估级联选择；仅需展开浏览而不需要选择时使用树组件。
          </p>
        </section>

        <section className="section" id="interactive">
          <h2>交互示例</h2>
          <p className="sectionLead">
            展开区域和项目，搜索设备名称并选择一台设备；清除后可重新选择。
          </p>
          <div className={styles.demo}>
            <label className={styles.field} htmlFor="device-tree-select">
              设备
            </label>
            <TreeSelect
              id="device-tree-select"
              aria-label="设备"
              className={styles.select ?? ''}
              value={value}
              onChange={(next) => setValue(next as string | undefined)}
              treeData={treeData}
              treeDefaultExpandAll
              showSearch
              treeNodeFilterProp="title"
              placeholder="请选择区域、项目或设备"
              allowClear
              notFoundContent="暂无匹配结果"
            />
            <output className={styles.feedback} aria-live="polite">
              {selected ? `当前选择：${selected.title}` : '尚未选择设备'}
            </output>
          </div>
          <p className={shared.note}>
            搜索匹配节点标题；保留完整父级路径，避免同名设备在不同项目下难以区分。
          </p>
        </section>

        <section className="section" id="variants">
          <h2>状态与变体</h2>
          <p className="sectionLead">
            根据选择数量、层级规模和可选范围，组合单选、多选、搜索与禁用状态。
          </p>
          <div className={styles.variants}>
            <article>
              <h3>单选与清空</h3>
              <p>适用于单个归属节点；允许清空时提供明确的清除入口。</p>
              <TreeSelect
                aria-label="单选设备"
                className={styles.select ?? ''}
                treeData={treeData}
                placeholder="请选择设备"
                allowClear
                treeDefaultExpandAll
              />
            </article>
            <article>
              <h3>搜索定位</h3>
              <p>节点较多时开启搜索，并将过滤字段设为用户熟悉的名称。</p>
              <TreeSelect
                aria-label="搜索设备"
                className={styles.select ?? ''}
                treeData={treeData}
                placeholder="搜索区域、项目或设备"
                showSearch
                treeNodeFilterProp="title"
                treeDefaultExpandAll
              />
            </article>
            <article>
              <h3>多选节点</h3>
              <p>允许选择多个设备；标签较多时限制展示数量并保留完整选择值。</p>
              <TreeSelect
                aria-label="多选设备"
                className={styles.select ?? ''}
                treeData={treeData}
                placeholder="请选择设备"
                treeCheckable
                showCheckedStrategy={TreeSelect.SHOW_PARENT}
                maxTagCount="responsive"
                treeDefaultExpandAll
              />
            </article>
            <article>
              <h3>禁用节点</h3>
              <p>保留无权限或停用节点的层级位置，但禁止用户选择该节点。</p>
              <TreeSelect
                aria-label="包含禁用节点的设备树"
                className={styles.select ?? ''}
                treeData={treeData}
                defaultValue="gw-a01"
                treeDefaultExpandAll
              />
            </article>
            <article>
              <h3>只读与错误</h3>
              <p>只读时保持当前值可见；校验失败时用错误状态和说明反馈原因。</p>
              <div className={styles.stack}>
                <TreeSelect
                  aria-label="只读设备"
                  className={styles.select ?? ''}
                  treeData={treeData}
                  defaultValue="gw-a01"
                  disabled
                />
                <div>
                  <TreeSelect
                    aria-label="未选择设备错误状态"
                    className={styles.select ?? ''}
                    treeData={treeData}
                    value={null}
                    status="error"
                    placeholder="请选择设备"
                  />
                  <span className={styles.errorText}>请选择一个设备。</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="tokens">
          <h2>Token</h2>
          <p className="sectionLead">
            触发框继承输入控件 Token；树节点、选中反馈和浮层使用全局语义颜色。
          </p>
          <div className={shared.tokens}>
            <div>
              <code>--input-height</code>
              <span>触发框高度</span>
              <code>controlHeight</code>
            </div>
            <div>
              <code>--input-radius</code>
              <span>触发框圆角</span>
              <code>borderRadius</code>
            </div>
            <div>
              <code>--input-border</code>
              <span>默认边框</span>
              <code>colorBorder</code>
            </div>
            <div>
              <code>--input-border-hover</code>
              <span>悬停边框</span>
              <code>hoverBorderColor</code>
            </div>
            <div>
              <code>--input-border-focus</code>
              <span>聚焦边框</span>
              <code>activeBorderColor</code>
            </div>
            <div>
              <code>--color-bg-elevated</code>
              <span>树形下拉浮层</span>
              <code>colorBgElevated</code>
            </div>
            <div>
              <code>--color-fill-tertiary</code>
              <span>节点悬停背景</span>
              <code>controlItemBgHover</code>
            </div>
            <div>
              <code>--color-primary-bg</code>
              <span>节点选中背景</span>
              <code>controlItemBgActive</code>
            </div>
            <div>
              <code>--color-primary</code>
              <span>选中态强调色</span>
              <code>colorPrimary</code>
            </div>
            <div>
              <code>--color-error</code>
              <span>错误状态与提示</span>
              <code>colorError</code>
            </div>
          </div>
        </section>

        <section className="section" id="development">
          <h2>开发用法</h2>
          <p className="sectionLead">
            用 treeData 表达父子关系；通过受控 value 与 onChange 管理选择结果。
          </p>
          <pre className={shared.code}>
            <code>{code}</code>
          </pre>
          <p className={shared.note}>
            每个节点使用稳定且唯一的
            value/key。异步加载子节点时提供加载状态；提交前校验节点是否仍有效，并对超大树评估虚拟滚动与搜索策略。
          </p>
        </section>
      </div>
    </ConfigProvider>
  );
}
