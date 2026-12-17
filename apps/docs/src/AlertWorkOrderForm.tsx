import { useState } from 'react';
import { Alert, Checkbox, Descriptions, Form, Input, Select } from 'antd';
import styles from './AlertWorkbenchPage.module.css';

export type WorkOrderDraft = { description: string; assignee: string };
type WorkOrderFields = WorkOrderDraft & { simulateFailure?: boolean };

export default function AlertWorkOrderForm({
  alarm,
  onSubmit,
}: {
  alarm: { id: string; device: string; place: string };
  onSubmit: (draft: WorkOrderDraft) => void;
}) {
  const [form] = Form.useForm<WorkOrderFields>();
  const [failed, setFailed] = useState(false);

  function submit({ description, assignee, simulateFailure }: WorkOrderFields) {
    if (simulateFailure) {
      form.setFieldValue('simulateFailure', false);
      setFailed(true);
      return;
    }

    onSubmit({ description: description.trim(), assignee });
  }

  return (
    <>
      <Descriptions
        size="small"
        column={1}
        items={[
          { key: 'alarm', label: '来源告警', children: alarm.id },
          { key: 'device', label: '关联设备', children: alarm.device },
          { key: 'place', label: '所在位置', children: alarm.place },
        ]}
      />
      <Form<WorkOrderFields>
        id="alert-work-order-form"
        name="alert-work-order"
        form={form}
        layout="vertical"
        onFinish={submit}
        scrollToFirstError={{ focus: true }}
      >
        <Form.Item
          name="description"
          label="任务说明"
          rules={[{ required: true, whitespace: true, message: '请填写任务说明。' }]}
        >
          <Input.TextArea
            className={styles.workOrderDescription ?? ''}
            rows={3}
            placeholder="说明要排查的问题和处理要求"
          />
        </Form.Item>
        <Form.Item
          name="assignee"
          label="负责人"
          rules={[{ required: true, message: '请选择负责人。' }]}
        >
          <Select
            placeholder="选择负责人"
            options={['林宇', '周宁', '陈伯言'].map((name) => ({ label: name, value: name }))}
          />
        </Form.Item>
        <Form.Item name="simulateFailure" valuePropName="checked" noStyle>
          <Checkbox>模拟本次工单提交失败</Checkbox>
        </Form.Item>
        {failed && (
          <Alert
            className={styles.workOrderFeedback ?? ''}
            type="error"
            showIcon
            title="模拟提交失败，已保留表单内容，请重试。"
          />
        )}
      </Form>
    </>
  );
}
