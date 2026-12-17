import { useState } from 'react';
import { Cascader, ConfigProvider } from 'antd';
import type { CascaderProps } from 'antd';
import shared from './DividerPage.module.css';
import styles from './CascaderPage.module.css';

const locations: NonNullable<CascaderProps['options']> = [
  {
    value: 'east',
    label: '华东园区',
    children: [
      {
        value: 'building-a',
        label: 'A 座',
        children: [
          { value: 'room-101', label: '101 机房' },
          { value: 'room-102', label: '102 机房' },
        ],
      },
      {
        value: 'building-b',
        label: 'B 座',
        children: [
          { value: 'room-201', label: '201 机房' },
          { value: 'room-202', label: '202 机房', disabled: true },
        ],
      },
    ],
  },
  {
    value: 'south',
    label: '华南园区',
    children: [
      {
        value: 'building-c',
        label: 'C 座',
        children: [
          { value: 'room-301', label: '301 机房' },
          { value: 'room-302', label: '302 机房' },
        ],
      },
    ],
  },
];

const code = `import { useState } from 'react';
import { Cascader } from 'antd';
import type { CascaderProps } from 'antd';

const options: CascaderProps['options'] = [
  { value: 'east', label: '华东园区', children: [
    { value: 'building-a', label: 'A 座', children: [
      { value: 'room-101', label: '101 机房' },
    ] },
  ] },
];

function LocationField() {
  const [value, setValue] = useState<(string | number | null)[]>([]);
  return (
    <Cascader
      options={options}
      value={value}
      onChange={(next) => setValue(next ?? [])}
      placeholder="请选择所属机房"
      showSearch
      allowClear
    />
  );
}`;

export default function CascaderPage() {
  const [value, setValue] = useState<(string | number | null)[]>([]);
  const [path, setPath] = useState('');

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">
          当选项有明确的父子层级，需要逐级定位并回填完整路径时使用级联选择。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>组织归属</h3>
            <p>按区域、部门和团队选择成员所属组织。</p>
          </article>
          <article>
            <h3>设备位置</h3>
            <p>按园区、楼栋和机房定位设备安装位置。</p>
          </article>
          <article>
            <h3>分类筛选</h3>
            <p>在多层分类中快速找到目标类目，并保留上下文。</p>
          </article>
        </div>
        <p className={shared.note}>
          层级较深、节点数量庞大或需要勾选父子节点时，先评估树选择；平铺的少量选项使用选择器。
        </p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          逐级选择园区、楼栋和机房；也可以搜索末级名称，选择后查看完整路径。
        </p>
        <ConfigProvider
          theme={{
            components: {
              Cascader: {
                optionSelectedBg: 'var(--color-primary-bg)',
                optionSelectedColor: 'var(--color-primary)',
              },
            },
          }}
        >
          <div className={styles.preview}>
            <label className={styles.field} htmlFor="location-cascader">
              设备位置
            </label>
            <Cascader
              id="location-cascader"
              aria-label="设备位置"
              className={styles.cascader ?? ''}
              options={locations}
              value={value}
              onChange={(next, selectedOptions) => {
                setValue(next ?? []);
                setPath(selectedOptions?.map((option) => String(option.label)).join(' / ') ?? '');
              }}
              placeholder="请选择所属机房"
              showSearch
              allowClear
            />
            <output className={styles.feedback} aria-live="polite">
              {path ? `当前选择：${path}` : '尚未选择设备位置'}
            </output>
          </div>
        </ConfigProvider>
        <p className={shared.note}>
          只有末级机房可作为有效位置；“202 机房”演示禁用节点。清空后路径提示同步复位。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          根据任务选择单选、多选与搜索，并明确已选、禁用和校验错误状态。
        </p>
        <ConfigProvider
          theme={{
            components: {
              Cascader: {
                optionSelectedBg: 'var(--color-primary-bg)',
                optionSelectedColor: 'var(--color-primary)',
              },
            },
          }}
        >
          <div className={styles.variants}>
            <article>
              <h3>默认与已选</h3>
              <p>展开后逐级浏览；选中时显示完整路径。</p>
              <Cascader
                aria-label="已选机房"
                className={styles.cascader ?? ''}
                options={locations}
                defaultValue={['east', 'building-a', 'room-101']}
                allowClear
              />
            </article>
            <article>
              <h3>搜索定位</h3>
              <p>输入机房名称，直接筛选符合路径的末级选项。</p>
              <Cascader
                aria-label="搜索机房"
                className={styles.cascader ?? ''}
                options={locations}
                showSearch
                placeholder="搜索机房"
              />
            </article>
            <article>
              <h3>多选</h3>
              <p>同一字段需要选择多个机房时使用；已选项以标签展示。</p>
              <Cascader
                aria-label="选择多个机房"
                className={styles.cascader ?? ''}
                options={locations}
                multiple
                maxTagCount="responsive"
                defaultValue={[
                  ['east', 'building-a', 'room-101'],
                  ['south', 'building-c', 'room-301'],
                ]}
                placeholder="请选择机房"
              />
            </article>
            <article>
              <h3>禁用与错误</h3>
              <p>不可编辑时禁用；校验未通过时显示错误原因。</p>
              <div className={styles.stack}>
                <Cascader
                  aria-label="禁用的机房选择"
                  className={styles.cascader ?? ''}
                  options={locations}
                  disabled
                  placeholder="不可编辑"
                />
                <div>
                  <Cascader
                    aria-label="错误的机房选择"
                    className={styles.cascader ?? ''}
                    options={locations}
                    status="error"
                    placeholder="请选择有效机房"
                  />
                  <span className={styles.errorText}>请选择可用的末级机房。</span>
                </div>
              </div>
            </article>
          </div>
        </ConfigProvider>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          输入框沿用字段 Token；浮层与选中项映射到语义色，保持与其他选择控件一致。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>--input-height</code>
            <span>标准触发框高度 · 32px</span>
            <code>controlHeight</code>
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
            <span>级联菜单浮层背景</span>
            <code>colorBgElevated</code>
          </div>
          <div>
            <code>--color-primary-bg</code>
            <span>选中项背景</span>
            <code>optionSelectedBg</code>
          </div>
          <div>
            <code>--color-primary</code>
            <span>选中项文字</span>
            <code>optionSelectedColor</code>
          </div>
          <div>
            <code>--color-error</code>
            <span>错误边框与说明</span>
            <code>colorError</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          以 options 描述父子节点，受控 value 是从根节点到选中节点的值数组；onChange 同步路径。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          节点的 value 在同层保持唯一；只有确实允许选择中间层时才启用 changeOnSelect。多选模式的
          value 是路径数组的集合。
        </p>
      </section>
    </div>
  );
}
