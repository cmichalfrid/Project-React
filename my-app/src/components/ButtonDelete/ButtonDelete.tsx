import React, { FC } from 'react';
import './ButtonDelete.scss';

interface ButtonDeleteProps {
  deleteProduct: () => void;
  disabled?: boolean;

}

const ButtonDelete: FC<ButtonDeleteProps> = ({ deleteProduct, disabled }) => {
  return <div className="BottonDelete">
    <button
      onClick={deleteProduct}
      disabled={disabled}
      className="delete-btn"
    >
      🗑️ מחק
    </button>
  </div>
}

export default ButtonDelete;
