import { FC } from "react";

type DeleteModalProps = {
  pendingDelete: { id: string; label: string } | null;
  onCancel: () => void;
  onConfirm: () => void;
};

const DeleteModal: FC<DeleteModalProps> = ({ pendingDelete, onCancel, onConfirm }) => {
  if (!pendingDelete) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <p className="muted small">Delete assignment</p>
        <p className="preview-title">Remove {pendingDelete.label}?</p>
        <p className="muted">
          This will remove the assignment from the schedule. You can reassign later, but this action cannot be undone.
        </p>
        <div className="modal-actions">
          <button className="secondary" type="button" onClick={onCancel}>
            Cancel
          </button>
          <button className="danger" type="button" onClick={onConfirm}>
            Delete assignment
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;

