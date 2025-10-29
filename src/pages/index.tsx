import { Button, Space, Table } from 'antd';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { DUMMY_DATA } from './constants/save-segment';
import Title from 'antd/es/typography/Title';

const SaveSegmentDrawer = dynamic(() => import('./components/save-segment'), {
  ssr: false,
});

export default function Home() {
  const columns = [
    {
      title: 'Schema Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Action',
      key: 'action',
      render: () => <Button type='link'>View</Button>,
    },
  ];
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);
  return (
    <div style={{ padding: '40px' }}>
      <Space
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '10px 5px',
          width: '500px',
        }}
      >
        <Title level={4} style={{ margin: 0 }}>
          Schemas Table
        </Title>
        <h2>
          <Button
            type='default'
            onClick={() => {
              setIsDrawerOpen(true);
            }}
          >
            Save Segment
          </Button>
        </h2>
      </Space>

      <Table
        columns={columns}
        dataSource={DUMMY_DATA}
        bordered
        scroll={{ x: 'max-content' }}
        style={{ width: '500px' }}
        pagination={false}
      />
      {isDrawerOpen ? (
        <SaveSegmentDrawer
          open={isDrawerOpen}
          onClose={() => {
            setIsDrawerOpen(false);
          }}
        />
      ) : null}
    </div>
  );
}
