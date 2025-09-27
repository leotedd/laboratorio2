import Modal from "./Modal";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  message: string;
};

export default function ConfirmDialog({ isOpen, onClose, onConfirm, message }: Props) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirmación">
      <p className="mb-6">{message}</p>
      <div className="flex justify-end gap-2">
        <button className="btn" onClick={onClose}>Cancelar</button>
        <button className="btn btn-primary" onClick={onConfirm}>Eliminar</button>
      </div>
    </Modal>
  );
}
