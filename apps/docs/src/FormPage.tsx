import { useState } from 'react';
import { Button, ConfigProvider, DatePicker, Form, Input, Select, Space, Switch } from 'antd';
import shared from './DividerPage.module.css';
import styles from './FormPage.module.css';

type DeviceFields = {
  name: string;
  serial: string;
  category: string;
  maintenance?: unknown;
  enabled: boolean;
};

const code = `import { Button, Form, Input, Select, Space } from 'antd';

function DeviceForm() {
  const [form] = Form.useForm();
  return (
    <Form form={form} layout="vertical" onFinish={(values) => console.log(values)}>
      <Form.Item name="name" label="设备名称" rules={[{ required: true, message: '请输入设备名称' }]}>
        <Input placeholder="例如：一号冷库网关" />
      </Form.Item>
      <Form.Item name="category" label="设备类型" rules={[{ required: true, message: '请选择设备类型' }]}>
        <Select options={[{ value: 'gateway', label: '网关' }]} placeholder="选择类型" />
      </Form.Item>
      <Space size={8}>
        <Button onClick={() => form.resetFields()}>重置</Button>
        <Button type="primary" htmlType="submit">保存设备</Button>
      </Space>
    </Form>
  );
}`;

export default function FormPage() {
  const [form] = Form.useForm<DeviceFields>();
  const [result, setResult] = useState('填写信息后保存设备；必填项为空时会显示字段错误。');

  return (
    <ConfigProvider
      theme={{ token: { colorPrimary: 'var(--color-primary)', colorError: 'var(--color-error)' } }}
    >
      <div className={shared.page}>
        <section className="section" id="use-cases">
          <h2>使用场景</h2>
          <p className="sectionLead">
            组织多个相关字段的录入、校验与提交，让用户清楚知道每项数据的用途。
          </p>
          <div className={shared.cards}>
            <article>
              <h3>基础录入</h3>
              <p>创建设备、维护档案等字段较少的任务采用垂直表单。</p>
            </article>
            <article>
              <h3>分步录入</h3>
              <p>字段较多或有明确阶段时分组，并在提交前复核。</p>
            </article>
            <article>
              <h3>查询筛选</h3>
              <p>列表上方使用紧凑表单，保留查询与重置的操作关系。</p>
            </article>
          </div>
          <p className={shared.note}>
            同一组字段保持清楚的标签、输入宽度与错误说明；不以占位文案代替标签。
          </p>
        </section>

        <section className="section" id="interactive">
          <h2>交互示例</h2>
          <p className="sectionLead">
            填写设备名称、编号和类型后保存；空值或编号格式错误会在对应字段下方提示。
          </p>
          <div className={styles.preview}>
            <h3>接入设备</h3>
            <p className={styles.intro}>登记设备的基础信息，用于后续监控与维护。</p>
            <Form<DeviceFields>
              form={form}
              layout="vertical"
              initialValues={{ enabled: true }}
              requiredMark
              onFinish={(values) => setResult(`已保存：${values.name}（${values.serial}）`)}
              onFinishFailed={() => setResult('请修正字段错误后重试。')}
            >
              <Form.Item
                name="name"
                label="设备名称"
                rules={[{ required: true, whitespace: true, message: '请输入设备名称' }]}
              >
                <Input
                  className={styles.standard ?? ''}
                  placeholder="例如：一号冷库网关"
                  maxLength={40}
                />
              </Form.Item>
              <Form.Item
                name="serial"
                label="设备编号"
                extra="使用 6–20 位英文字母、数字或连字符。"
                rules={[
                  { required: true, message: '请输入设备编号' },
                  { pattern: /^[A-Za-z0-9-]{6,20}$/, message: '请输入 6–20 位字母、数字或连字符' },
                ]}
              >
                <Input className={styles.standard ?? ''} placeholder="例如：GW-10001" />
              </Form.Item>
              <Form.Item
                name="category"
                label="设备类型"
                rules={[{ required: true, message: '请选择设备类型' }]}
              >
                <Select
                  className={styles.standard ?? ''}
                  popupClassName={styles.selectPopup ?? ''}
                  placeholder="选择设备类型"
                  options={[
                    { value: 'gateway', label: '网关' },
                    { value: 'sensor', label: '传感器' },
                    { value: 'controller', label: '控制器' },
                  ]}
                />
              </Form.Item>
              <Form.Item name="maintenance" label="计划维护日期">
                <DatePicker
                  className={styles.standard ?? ''}
                  popupClassName={styles.calendarPopup ?? ''}
                  placeholder="选择日期（选填）"
                />
              </Form.Item>
              <Form.Item name="enabled" label="启用监控" valuePropName="checked">
                <Switch aria-label="启用监控" />
              </Form.Item>
              <Form.Item className={styles.actions ?? ''}>
                <Space size={8}>
                  <Button
                    onClick={() => {
                      form.resetFields();
                      setResult('表单已重置。');
                    }}
                  >
                    重置
                  </Button>
                  <Button type="primary" htmlType="submit">
                    保存设备
                  </Button>
                </Space>
              </Form.Item>
            </Form>
            <output className={styles.feedback} aria-live="polite">
              {result}
            </output>
          </div>
          <p className={shared.note}>
            示例保存结果仅显示在页面内；实际项目需接入接口并处理提交中、成功和失败反馈。
          </p>
        </section>

        <section className="section" id="variants">
          <h2>状态与变体</h2>
          <p className="sectionLead">
            布局随任务变化；字段应明确默认、必填、禁用和校验失败等状态。
          </p>
          <div className={styles.variants}>
            <article>
              <h3>垂直布局</h3>
              <p>标签在上方，适合创建与编辑任务。</p>
              <Form layout="vertical">
                <Form.Item label="项目名称" required>
                  <Input className={styles.standard ?? ''} placeholder="输入项目名称" />
                </Form.Item>
                <Form.Item label="说明">
                  <Input.TextArea
                    className={styles.long ?? ''}
                    rows={2}
                    placeholder="补充说明（选填）"
                  />
                </Form.Item>
              </Form>
            </article>
            <article>
              <h3>水平布局</h3>
              <p>适合标签简短、字段较少且空间充足的面板。</p>
              <Form layout="horizontal" labelCol={{ flex: '80px' }} wrapperCol={{ flex: '1' }}>
                <Form.Item label="负责人">
                  <Input className={styles.standard ?? ''} placeholder="输入负责人" />
                </Form.Item>
                <Form.Item label="部门">
                  <Select
                    className={styles.standard ?? ''}
                    placeholder="选择部门"
                    options={[{ value: 'ops', label: '运维部' }]}
                  />
                </Form.Item>
              </Form>
            </article>
            <article>
              <h3>紧凑筛选</h3>
              <p>在列表上方组合查询字段与操作。</p>
              <Form layout="inline" className={styles.inline}>
                <Form.Item label="设备">
                  <Input placeholder="设备名称" />
                </Form.Item>
                <Form.Item>
                  <Button type="primary">查询</Button>
                </Form.Item>
              </Form>
            </article>
            <article>
              <h3>禁用与错误</h3>
              <p>不可更改的信息禁用；校验错误紧贴对应字段。</p>
              <Form layout="vertical">
                <Form.Item label="设备编号">
                  <Input className={styles.standard ?? ''} disabled defaultValue="GW-10001" />
                </Form.Item>
                <Form.Item
                  label="设备名称"
                  required
                  validateStatus="error"
                  help="设备名称不能为空。"
                >
                  <Input
                    className={styles.standard ?? ''}
                    status="error"
                    placeholder="请输入设备名称"
                  />
                </Form.Item>
              </Form>
            </article>
          </div>
        </section>

        <section className="section" id="tokens">
          <h2>Token</h2>
          <p className="sectionLead">
            表单统一字段尺寸、标签排版、间距与错误反馈；操作按钮沿用按钮 Token。
          </p>
          <div className={shared.tokens}>
            <div>
              <code>--input-height</code>
              <span>标准字段高度 · 32px</span>
              <code>controlHeight</code>
            </div>
            <div>
              <code>--input-border</code>
              <span>字段默认边框</span>
              <code>colorBorder</code>
            </div>
            <div>
              <code>--input-border-focus</code>
              <span>字段聚焦边框</span>
              <code>activeBorderColor</code>
            </div>
            <div>
              <code>--color-text</code>
              <span>标签与输入文字</span>
              <code>labelColor / colorText</code>
            </div>
            <div>
              <code>--color-text-secondary</code>
              <span>补充说明</span>
              <code>colorTextDescription</code>
            </div>
            <div>
              <code>--color-error</code>
              <span>错误说明与边框</span>
              <code>colorError</code>
            </div>
            <div>
              <code>--space-lg</code>
              <span>表单区块内边距 · 24px</span>
              <code>layout spacing</code>
            </div>
            <div>
              <code>--color-primary</code>
              <span>提交按钮</span>
              <code>colorPrimary</code>
            </div>
          </div>
        </section>

        <section className="section" id="development">
          <h2>开发用法</h2>
          <p className="sectionLead">
            通过 Form.Item 的 name、label 与 rules 绑定字段；在 onFinish 中提交验证后的数据。
          </p>
          <pre className={shared.code}>
            <code>{code}</code>
          </pre>
          <p className={shared.note}>
            表单页操作放在底部左侧，次操作在前、主操作在后。接口错误应映射到字段或在表单顶部给出可恢复的说明。
          </p>
        </section>
      </div>
    </ConfigProvider>
  );
}
