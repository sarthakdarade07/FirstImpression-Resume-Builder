import React from "react";
import ConfirmModal from "./ConfirmModal";

const DeleteConfirmModal = ({
  isOpen,
  title = "Delete Item",
  message = "Are you sure you want to delete this item? This action cannot be undone.",
  confirmText = "Delete",
  cancelText = "Cancel",
  isLoading = false,
  onConfirm,
  onClose,
}) => {
  return (
    <ConfirmModal
      isOpen={isOpen}
      title={title}
      message={message}
      yesText={confirmText}
      noText={cancelText}
      loadingText="Deleting..."
      isLoading={isLoading}
      variant="danger"
      onYes={onConfirm}
      onNo={onClose}
      onClose={onClose}
    />
  );
};

export default DeleteConfirmModal;
