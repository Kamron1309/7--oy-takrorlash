// import React, { useState } from 'react';
// import { List, Button, Card, Modal, Form, Input, Space, Typography, Alert } from 'antd';
// import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
// import { useFAQs, useCreateFAQ, useUpdateFAQ, useDeleteFAQ } from '../hooks/useFAQs';

// const { Title } = Typography;
// const { TextArea } = Input;

// const FAQList = () => {
//   const { data: faqs, isLoading, error } = useFAQs();
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingFaq, setEditingFaq] = useState(null);
//   const [form] = Form.useForm();

//   const createMutation = useCreateFAQ();
//   const updateMutation = useUpdateFAQ();
//   const deleteMutation = useDeleteFAQ();

//   const showModal = (faq = null) => {
//     setEditingFaq(faq);
//     form.setFieldsValue(faq || { question: '', answer: '' });
//     setIsModalOpen(true);
//   };

//   const handleCancel = () => {
//     setIsModalOpen(false);
//     setEditingFaq(null);
//     form.resetFields();
//   };

//   const handleSubmit = async (values) => {
//     try {
//       if (editingFaq) {
//         await updateMutation.mutateAsync({ id: editingFaq.id, data: values });
//       } else {
//         await createMutation.mutateAsync(values);
//       }
//       handleCancel();
//     } catch (error) {
//       console.error('Error saving FAQ:', error);
//     }
//   };

//   const handleDelete = async (id) => {
//     Modal.confirm({
//       title: 'Are you sure you want to delete this FAQ?',
//       content: 'This action cannot be undone.',
//       okText: 'Yes',
//       okType: 'danger',
//       cancelText: 'No',
//       onOk: () => deleteMutation.mutate(id),
//     });
//   };

//   if (isLoading) {
//     return (
//       <div style={{ textAlign: 'center', padding: '50px' }}>
//         <Title level={3}>Loading FAQs...</Title>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <Alert
//         message="Error loading FAQs"
//         description={error.message}
//         type="error"
//         style={{ margin: '20px' }}
//       />
//     );
//   }

//   return (
//     <div style={{ padding: '24px' }}>
//       <Card>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
//           <Title level={2}>FAQ Management</Title>
//           <Button 
//             type="primary" 
//             icon={<PlusOutlined />} 
//             onClick={() => showModal()}
//             size="large"
//           >
//             Add New FAQ
//           </Button>
//         </div>

//         <List
//           dataSource={faqs || []}
//           renderItem={(faq) => (
//             <List.Item
//               actions={[
//                 <Button 
//                   icon={<EditOutlined />} 
//                   onClick={() => showModal(faq)}
//                   disabled={deleteMutation.isPending}
//                 >
//                   Edit
//                 </Button>,
//                 <Button 
//                   danger 
//                   icon={<DeleteOutlined />} 
//                   onClick={() => handleDelete(faq.id)}
//                   loading={deleteMutation.variables === faq.id && deleteMutation.isPending}
//                 >
//                   Delete
//                 </Button>
//               ]}
//             >
//               <List.Item.Meta
//                 title={<Text strong>{faq.question}</Text>}
//                 description={faq.answer}
//               />
//             </List.Item>
//           )}
//           locale={{ emptyText: 'No FAQs found. Create your first FAQ!' }}
//         />
//       </Card>

//       <Modal
//         title={editingFaq ? 'Edit FAQ' : 'Create New FAQ'}
//         open={isModalOpen}
//         onCancel={handleCancel}
//         footer={null}
//         width={600}
//       >
//         <Form
//           form={form}
//           layout="vertical"
//           onFinish={handleSubmit}
//         >
//           <Form.Item
//             name="question"
//             label="Question"
//             rules={[{ required: true, message: 'Please enter a question' }]}
//           >
//             <TextArea rows={3} placeholder="Enter your question" />
//           </Form.Item>

//           <Form.Item
//             name="answer"
//             label="Answer"
//             rules={[{ required: true, message: 'Please enter an answer' }]}
//           >
//             <TextArea rows={5} placeholder="Enter the answer" />
//           </Form.Item>

//           <Form.Item>
//             <Space>
//               <Button 
//                 type="primary" 
//                 htmlType="submit"
//                 loading={createMutation.isPending || updateMutation.isPending}
//               >
//                 {editingFaq ? 'Update' : 'Create'}
//               </Button>
//               <Button onClick={handleCancel}>
//                 Cancel
//               </Button>
//             </Space>
//           </Form.Item>
//         </Form>
//       </Modal>
//     </div>
//   );
// };

// export default FAQList;



import React, { useState } from 'react';
import { List, Button, Card, Modal, Form, Input, Space, Typography, Alert, Spin } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { useFAQs, useCreateFAQ, useUpdateFAQ, useDeleteFAQ } from '../hooks/useFAQs';

const { Title, Text } = Typography;
const { TextArea } = Input;

const FAQList = () => {
  const { data: faqs, isLoading, error } = useFAQs();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState(null);
  const [form] = Form.useForm();

  const createMutation = useCreateFAQ();
  const updateMutation = useUpdateFAQ();
  const deleteMutation = useDeleteFAQ();

  const showModal = (faq = null) => {
    setEditingFaq(faq);
    form.setFieldsValue(faq || { question: '', answer: '' });
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingFaq(null);
    form.resetFields();
  };

  const handleSubmit = async (values) => {
    try {
      if (editingFaq) {
        await updateMutation.mutateAsync({ id: editingFaq.id, data: values });
      } else {
        await createMutation.mutateAsync(values);
      }
      handleCancel();
    } catch (err) {
      console.error('Error saving FAQ:', err);
    }
  };

  const handleDelete = (id) => {
    Modal.confirm({
      title: 'Are you sure you want to delete this FAQ?',
      content: 'This action cannot be undone.',
      okText: 'Yes',
      okType: 'danger',
      cancelText: 'No',
      onOk: () => deleteMutation.mutate({ id }),
    });
  };

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
        <Title level={3}>Loading FAQs...</Title>
      </div>
    );
  }

  if (error) {
    return (
      <Alert
        message="Error loading FAQs"
        description={error.message}
        type="error"
        style={{ margin: '20px' }}
      />
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <Title level={2}>FAQ Management</Title>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => showModal()}
            size="large"
          >
            Add New FAQ
          </Button>
        </div>

        <List
          dataSource={Array.isArray(faqs) ? faqs : []}
          renderItem={(faq) => (
            <List.Item
              actions={[
                <Button
                  icon={<EditOutlined />}
                  onClick={() => showModal(faq)}
                >
                  Edit
                </Button>,
                <Button
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleDelete(faq.id)}
                  loading={deleteMutation.variables?.id === faq.id && deleteMutation.isLoading}
                >
                  Delete
                </Button>
              ]}
            >
              <List.Item.Meta
                title={<Text strong>{faq.question}</Text>}
                description={faq.answer}
              />
            </List.Item>
          )}
          locale={{ emptyText: 'No FAQs found. Create your first FAQ!' }}
        />
      </Card>

      <Modal
        title={editingFaq ? 'Edit FAQ' : 'Create New FAQ'}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="question"
            label="Question"
            rules={[{ required: true, message: 'Please enter a question' }]}
          >
            <TextArea rows={3} placeholder="Enter your question" />
          </Form.Item>

          <Form.Item
            name="answer"
            label="Answer"
            rules={[{ required: true, message: 'Please enter an answer' }]}
          >
            <TextArea rows={5} placeholder="Enter the answer" />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button
                type="primary"
                htmlType="submit"
                loading={createMutation.isLoading || updateMutation.isLoading}
              >
                {editingFaq ? 'Update' : 'Create'}
              </Button>
              <Button onClick={handleCancel}>
                Cancel
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default FAQList;
