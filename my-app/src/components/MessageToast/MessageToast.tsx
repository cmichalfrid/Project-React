// MessageToast.tsx
import React, { useEffect, useState } from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import 'bootstrap/dist/css/bootstrap.min.css';
import { clearMessage } from '../../redux/slices/massageSlice';

const MessageToast = () => {
  const message = useSelector((allStore: any) => allStore.message);
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (message.text) {
      setShow(true);

      const timeout = setTimeout(() => {
        setShow(false);
        dispatch(clearMessage());
      }, 3000);

      return () => clearTimeout(timeout);
    }
  }, [message, dispatch]);

  if (!message.text) return null;

  return (
    <ToastContainer position="top-center" className="p-3">
      <Toast
        show={show}
        onClose={() => {
          setShow(false);
          dispatch(clearMessage());
        }}
        bg={message.type === 'success' ? 'success' : 'danger'}
        delay={3000}
        autohide
      >
        <Toast.Body className="text-white text-center">{message.text}</Toast.Body>
      </Toast>
    </ToastContainer>
  );
};

export default MessageToast;
