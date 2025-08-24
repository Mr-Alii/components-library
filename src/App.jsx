import React, { useState } from "react";
import Button from "./components/Button";
import Card from "./components/Card";
import Modal from "./components/Modal";

export default function App() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="p-6 space-y-10">
      {/* Buttons */}
      <div className="space-x-4">
        <Button variant="primary" onClick={() => alert("Primary Clicked")}>
          Primary
        </Button>
        <Button variant="secondary" onClick={() => alert("Secondary Clicked")}>
          Secondary
        </Button>
        <Button variant="danger" onClick={() => alert("Danger Clicked")}>
          Danger
        </Button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <Card title="Card One" description="This is card one." image="https://picsum.photos/200/150?1" />
        <Card title="Card Two" description="This is card two." image="https://picsum.photos/200/150?2" />
        <Card title="Card Three" description="This is card three." image="https://picsum.photos/200/150?3" />
        <Card title="Card Four" description="This is card four." image="https://picsum.photos/200/150?4" />
        <Card title="Card Five" description="This is card five." image="https://picsum.photos/200/150?5" />
      </div>

      {/* Modal */}
      <div>
        <Button variant="primary" onClick={() => setOpenModal(true)}>
          Open Modal
        </Button>
        <Modal isOpen={openModal} onClose={() => setOpenModal(false)}>
          <h2 className="text-xl font-bold">This is a Modal</h2>
          <p className="mt-2">You can put any content here!</p>
          <Button variant="danger" onClick={() => setOpenModal(false)}>
            Close
          </Button>
        </Modal>
      </div>
    </div>
  );
}
