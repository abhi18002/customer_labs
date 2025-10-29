/* eslint-disable @typescript-eslint/no-explicit-any */
import { LeftOutlined, MinusOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Drawer, Form, Input, notification, Select, Space } from 'antd';
import { useForm } from 'antd/es/form/Form';
import { FC } from 'react';
import style from './index.module.scss';
import { REQUIRED_MESSAGE, SCHEMA_OPTIONS } from '../constants/save-segment';
import axios from 'axios';
import MinusIcon from './icons/minus';

type DrawerProps = {
  open?: boolean;
  onClose: () => void;
};

const SaveSegment: FC<DrawerProps> = ({ open, onClose }) => {
  const [form] = useForm();

  const getDotClass = (value?: string) => {
    const selected = SCHEMA_OPTIONS.find((opt) => opt.value === value);
    if (selected?.user_type === 'user') return '';
    if (selected?.user_type === 'group') return 'red';
    return 'grey';
  };
  const getAllSelected = (): string[] => {
    const schemas = form.getFieldValue('schemas') || [];
    return schemas.map((s: { value?: string }) => s?.value).filter(Boolean);
  };
  const handleSubmit = async (values: any) => {
    const payload = {
      segment_name: values.segment_name,
      schema: values.schemas.map((schema: any) => ({
        [schema.value]:
          SCHEMA_OPTIONS.find((o) => o.value === schema.value)?.label || '',
      })),
    };
    try {
      await axios.post('/api/save', payload);
      notification.success({
        message: '',
        description: `Segment saved successfully`,
        placement: 'bottom',
        duration: 3,
      });
    } catch (err) {
      notification.error({
        message: '',
        description: `Error saving segment`,
        placement: 'bottom',
        duration: 3,
      });
    }
  };

  return (
    <>
      <Drawer
        width={400}
        title={
          <Space>
            <div onClick={onClose} style={{ cursor: 'pointer' }}>
              <LeftOutlined />
            </div>
            &nbsp; Save Segment
          </Space>
        }
        placement='right'
        closable={false}
        onClose={onClose}
        footer={
          <Space>
            <Button
              className={style['segment']}
              onClick={() => {
                form.validateFields().then(() => {
                  form.submit();
                });
              }}
            >
              Save Segment
            </Button>
            <Button
              onClick={onClose}
              style={{ color: '#d34875', padding: '20px', fontWeight: 800 }}
            >
              Cancel
            </Button>
          </Space>
        }
        open={open}
        getContainer={false}
        styles={{
          header: { background: '#3aadbc', color: 'white' },
          footer: { padding: '30px', background: '#f6f6f6' },
        }}
      >
        <Form form={form} onFinish={handleSubmit}>
          <p>Enter the Name of the segment</p>
          <br />
          <Form.Item
            name='segment_name'
            rules={[{ required: true, message: REQUIRED_MESSAGE }]}
          >
            <Input placeholder='Name of the segment'></Input>
          </Form.Item>
          <p>
            To save your segment, you need to add the segments to build the
            query
          </p>
          <Space className={style['text']}>
            <Space>
              <div className={style['dot']}></div>- User Traits
            </Space>
            <Space>
              <div className={`${style['dot']} ${style['red']}`}></div>- Group
              Traits
            </Space>
          </Space>
          <div>
            <br />
            <Form.List name='schemas' initialValue={[{ value: undefined }]}>
              {(fields, { add, remove }) => (
                <>
                  {fields.map((field) => (
                    <Form.Item
                      noStyle
                      shouldUpdate={(prev, next) =>
                        prev.schemas !== next.schemas
                      }
                      key={field.key}
                    >
                      {() => {
                        const currentValue = form.getFieldValue([
                          'schemas',
                          field.name,
                          'value',
                        ]);
                        const selectedValues = getAllSelected();

                        const options = SCHEMA_OPTIONS.filter(
                          (opt) =>
                            !selectedValues.includes(opt.value) ||
                            opt.value === currentValue
                        );

                        return (
                          <Space
                            style={{ display: 'flex', padding: '10px 0' }}
                            align='center'
                          >
                            <div
                              className={`${style.dot} ${
                                style[getDotClass(currentValue)]
                              }`}
                            ></div>
                            <Form.Item
                              {...field}
                              name={[field.name, 'value']}
                              style={{ marginBottom: 0 }}
                              rules={[
                                { required: true, message: REQUIRED_MESSAGE },
                              ]}
                            >
                              <Select
                                placeholder='Add schema to segment'
                                style={{ width: 300, height: 40 }}
                                options={options.map((opt) => ({
                                  label: opt.label,
                                  value: opt.value,
                                }))}
                              />
                            </Form.Item>

                            <Button
                              type='text'
                              icon={
                                <div className={style['minus']}>
                                  <MinusIcon />
                                </div>
                              }
                              onClick={() => remove(field.name)}
                              disabled={fields.length === 1}
                            />
                          </Space>
                        );
                      }}
                    </Form.Item>
                  ))}

                  <Button
                    type='link'
                    icon={<PlusOutlined />}
                    onClick={() => add()}
                    style={{
                      marginTop: 10,
                      color: '#3fb494',
                      fontWeight: 800,
                      textDecoration: 'underline',
                    }}
                  >
                    Add new schema
                  </Button>
                </>
              )}
            </Form.List>
          </div>
        </Form>
      </Drawer>
    </>
  );
};

export default SaveSegment;
