import { useState } from 'react';
import { ConfigProvider, Transfer } from 'antd';
import type { TransferProps } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import shared from './DividerPage.module.css';
import styles from './TransferPage.module.css';

type Item = NonNullable<TransferProps['dataSource']>[number];

const devices: Item[] = [
  { key: 'gw-01', title: '冷库网关 A-01', description: '华东仓 · 在线' },
  { key: 'gw-02', title: '冷库网关 A-02', description: '华东仓 · 在线' },
  { key: 'gw-03', title: '冷柜网关 B-01', description: '华南门店 · 在线' },
  { key: 'gw-04', title: '冷柜网关 B-02', description: '华南门店 · 离线' },
  { key: 'gw-05', title: '机组网关 C-01', description: '华北机房 · 在线' },
  { key: 'gw-06', title: '机组网关 C-02', description: '华北机房 · 维护中' },
  { key: 'gw-07', title: '仓储网关 D-01', description: '西南仓 · 在线' },
  { key: 'gw-08', title: '仓储网关 D-02', description: '西南仓 · 在线', disabled: true },
];

const initialTargetKeys = ['gw-02', 'gw-05'];
const itemLocale = { itemUnit: '项', itemsUnit: '项' };
const code = `import { useState } from 'react';
import { ConfigProvider, Transfer } from 'antd';
import type { TransferProps } from 'antd';
import zhCN from 'antd/locale/zh_CN';

type Device = NonNullable<TransferProps['dataSource']>[number];
const devices: Device[] = [
  { key: 'gw-01', title: '冷库网关 A-01', description: '华东仓 · 在线' },
  { key: 'gw-02', title: '冷库网关 A-02', description: '华东仓 · 在线' },
];

function DeviceAssignment() {
  const [targetKeys, setTargetKeys] = useState<string[]>(['gw-02']);
  return (
    <ConfigProvider locale={zhCN}>
      <Transfer
        dataSource={devices}
        titles={['可选设备', '已分配设备']}
        targetKeys={targetKeys}
        onChange={(nextKeys) => setTargetKeys(nextKeys as string[])}
        render={(item) => item.title ?? item.key}
        showSearch
        filterOption={(input, item) =>
          String(item.title).toLowerCase().includes(input.toLowerCase())
        }
        locale={{ itemUnit: '项', itemsUnit: '项', searchPlaceholder: '搜索设备' }}
      />
    </ConfigProvider>
  );
}`;

export default function TransferPage() {
  const [targetKeys, setTargetKeys] = useState<string[]>(initialTargetKeys);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [oneWayKeys, setOneWayKeys] = useState<string[]>(['gw-01']);
  const selectedItems = devices.filter((item) => targetKeys.includes(item.key));
  const transferChange: NonNullable<TransferProps['onChange']> = (nextKeys) => {
    setTargetKeys(nextKeys as string[]);
  };
  const transferSelect: NonNullable<TransferProps['onSelectChange']> = (source, target) => {
    setSelectedKeys([...source, ...target] as string[]);
  };
  const readColor = (name: string) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const transferTheme = {
    colorPrimary: readColor('--color-primary'),
    colorPrimaryHover: readColor('--color-primary-hover'),
    colorPrimaryActive: readColor('--color-primary-active'),
    colorPrimaryBg: readColor('--color-primary-bg'),
    colorPrimaryBgHover: readColor('--color-primary-bg-hover'),
    colorPrimaryBorder: readColor('--color-primary-border'),
    colorBorder: readColor('--color-border'),
    colorSplit: readColor('--color-border-secondary'),
    colorText: readColor('--color-text'),
    colorTextSecondary: readColor('--color-text-secondary'),
    colorTextDisabled: readColor('--control-text-disabled'),
    colorBgContainer: readColor('--color-bg-container'),
    colorBgContainerDisabled: readColor('--control-bg-disabled'),
    controlItemBgHover: readColor('--color-fill-tertiary'),
    controlItemBgActive: readColor('--color-primary-bg'),
    controlItemBgActiveHover: readColor('--color-primary-bg-hover'),
    fontFamily: readColor('--font-family'),
    borderRadius: 8,
  };

  return (
    <ConfigProvider locale={zhCN} theme={{ token: transferTheme }}>
      <div className={shared.page}>
        <section className="section" id="use-cases">
          <h2>使用场景</h2>
          <p className="sectionLead">
            在两个列表之间挑选并移动条目，适合批量配置归属、权限或处理范围。
          </p>
          <div className={shared.cards}>
            <article>
              <h3>设备与分组</h3>
              <p>将网关、传感器等设备批量加入指定项目、仓库或设备组。</p>
            </article>
            <article>
              <h3>用户与角色</h3>
              <p>为角色分配用户，或为用户授予可访问的业务资源。</p>
            </article>
            <article>
              <h3>流程与范围</h3>
              <p>选择需要执行的节点、字段或数据范围，再提交配置。</p>
            </article>
          </div>
          <p className={shared.note}>
            选项规模较大时开启搜索；若选择与移出需要不同权限或步骤，应拆成明确的独立流程。
          </p>
        </section>

        <section className="section" id="interactive">
          <h2>交互示例</h2>
          <p className="sectionLead">
            搜索设备名称，勾选条目并移动到已分配列表。右侧列表反映当前配置。
          </p>
          <div className={styles.demo}>
            <div className={styles.demoHeader}>
              <div>
                <h3>分配设备到「华东冷链项目」</h3>
                <p>支持按名称搜索；离线设备仍可配置。</p>
              </div>
              <span className={styles.count}>
                {targetKeys.length} / {devices.length} 已分配
              </span>
            </div>
            <div className={styles.transferWrap}>
              <Transfer
                dataSource={devices}
                titles={['可选设备', '已分配设备']}
                targetKeys={targetKeys}
                selectedKeys={selectedKeys}
                onChange={transferChange}
                onSelectChange={transferSelect}
                render={(item) => item.title ?? item.key}
                showSearch
                filterOption={(input, item) =>
                  `${item.title ?? ''} ${item.description ?? ''}`
                    .toLowerCase()
                    .includes(input.toLowerCase())
                }
                listStyle={{
                  width: 'var(--transfer-list-width)',
                  height: 'var(--transfer-list-height)',
                }}
                locale={{
                  ...itemLocale,
                  searchPlaceholder: '搜索设备名称或状态',
                  notFoundContent: '没有匹配的设备',
                }}
              />
            </div>
            <div className={styles.summary} aria-live="polite">
              <strong>已选设备</strong>
              <span>
                {selectedItems.length
                  ? selectedItems.map((item) => item.title).join('、')
                  : '尚未分配设备'}
              </span>
            </div>
          </div>
          <p className={shared.note}>
            移动操作立即更新右侧列表；实际业务应在表单提交时统一保存，并提供取消或重置路径。
          </p>
        </section>

        <section className="section" id="variants">
          <h2>状态与变体</h2>
          <p className="sectionLead">根据配置方向、可操作范围和数据状态选择合适的列表行为。</p>
          <div className={styles.variants}>
            <article>
              <h3>单向添加</h3>
              <p>适用于只允许添加、不能从目标端移除的授权或订阅流程。</p>
              <Transfer
                dataSource={devices.slice(0, 4)}
                targetKeys={oneWayKeys}
                onChange={(keys) => setOneWayKeys(keys as string[])}
                oneWay
                titles={['可添加', '已添加']}
                locale={itemLocale}
                render={(item) => item.title ?? item.key}
                listStyle={{ width: 220, height: 210 }}
                showSearch
              />
            </article>
            <article>
              <h3>禁用条目</h3>
              <p>条目暂不可操作时保留在列表并解释原因；此例中的 D-02 不可选。</p>
              <Transfer
                dataSource={devices.slice(6)}
                targetKeys={[]}
                onChange={() => undefined}
                locale={itemLocale}
                render={(item) => item.title ?? item.key}
                listStyle={{ width: 220, height: 210 }}
              />
            </article>
            <article>
              <h3>只读已配置</h3>
              <p>查看既有归属时禁用组件，仍可浏览两侧列表内容。</p>
              <Transfer
                dataSource={devices.slice(0, 4)}
                targetKeys={['gw-02']}
                disabled
                locale={itemLocale}
                render={(item) => item.title ?? item.key}
                listStyle={{ width: 220, height: 210 }}
              />
            </article>
            <article>
              <h3>空结果与搜索</h3>
              <p>搜索无匹配项时给出清晰空态；关键词应覆盖名称或辅助描述。</p>
              <Transfer
                dataSource={[] as Item[]}
                targetKeys={[]}
                locale={{
                  ...itemLocale,
                  searchPlaceholder: '搜索设备',
                  notFoundContent: '暂无可分配设备',
                }}
                render={(item) => item.title ?? item.key}
                showSearch
                listStyle={{ width: 220, height: 210 }}
              />
            </article>
          </div>
          <p className={shared.note}>
            提交中、加载失败和权限不足属于业务状态，应在组件外提供反馈与恢复动作；不要只依赖颜色区分状态。
          </p>
        </section>

        <section className="section" id="tokens">
          <h2>Token</h2>
          <p className="sectionLead">
            Transfer 沿用全局语义色和基础控件 Token；列表尺寸与面板几何由组件 Token 管理。
          </p>
          <div className={shared.tokens}>
            <div>
              <code>--transfer-list-width</code>
              <span>标准列表宽度</span>
              <code>280px</code>
            </div>
            <div>
              <code>--transfer-list-height</code>
              <span>标准列表高度</span>
              <code>320px</code>
            </div>
            <div>
              <code>--transfer-item-padding-block</code>
              <span>列表项纵向间距</span>
              <code>--space-xs</code>
            </div>
            <div>
              <code>--transfer-item-gap</code>
              <span>列表项内容间距</span>
              <code>--space-xs</code>
            </div>
            <div>
              <code>--transfer-panel-radius</code>
              <span>列表面板圆角</span>
              <code>--radius-lg</code>
            </div>
            <div>
              <code>--transfer-operation-gap</code>
              <span>操作按钮组间距</span>
              <code>--space-xs</code>
            </div>
            <div>
              <code>--color-primary</code>
              <span>选中、焦点与交互强调</span>
              <code>colorPrimary</code>
            </div>
            <div>
              <code>--color-border-secondary</code>
              <span>面板分隔线</span>
              <code>colorSplit</code>
            </div>
            <div>
              <code>--color-text-secondary</code>
              <span>描述与辅助信息</span>
              <code>colorTextSecondary</code>
            </div>
            <div>
              <code>--control-bg-disabled</code>
              <span>禁用背景</span>
              <code>colorBgContainerDisabled</code>
            </div>
          </div>
        </section>

        <section className="section" id="development">
          <h2>开发用法</h2>
          <p className="sectionLead">
            用受控的 targetKeys 作为已选目标集合，统一处理数据源、搜索和移动回调。
          </p>
          <pre className={shared.code}>
            <code>{code}</code>
          </pre>
          <p className={shared.note}>
            每项必须有稳定且唯一的 key。搜索使用本地过滤时，filterOption
            应匹配用户可识别的信息；远程数据请在外部管理查询、分页与加载状态。表单中建议保存
            targetKeys，而不是保存渲染后的列表项。
          </p>
        </section>
      </div>
    </ConfigProvider>
  );
}
