'use client';
import { useState } from 'react';
import { AdminOrdersList } from './AdminOrdersList'; 
import { AdminUpdateStatus } from './AdminUpdateStatus'; 
import { AdminPaymentProofs } from './AdminPaymentProofs'; 

export interface Order {
  id: string;
  tier_name: string;
  tier_price: number;
  payment_status: string;
  project_status: string;
  paid_30_proof_url: string | null;
  paid_70_proof_url: string | null;
  paid_30_verified: boolean;
  paid_70_verified: boolean;
  requirements: string | null;
  user_email: string;
  phone: string | null;
  created_at: string;
  updated_at: string;
}

interface AdminClientProps {
  initialOrders: Order[];
}

export function AdminClient({ initialOrders }: AdminClientProps) {
  const [orders, setOrders] = useState(initialOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showProofsModal, setShowProofsModal] = useState(false);

  const handleOrderUpdate = (updatedOrder:  Order) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === updatedOrder.id ? updatedOrder : order
      )
    );
  };

  return (
    <>
      <AdminOrdersList
        orders={orders}
        onUpdateStatus={(order) => {
          setSelectedOrder(order);
          setShowStatusModal(true);
        }}
        onViewProofs={(order) => {
          setSelectedOrder(order);
          setShowProofsModal(true);
        }}
        onOrderUpdated={handleOrderUpdate}
      />

      {/* Status Update Modal */}
      {selectedOrder && (
        <AdminUpdateStatus
          isOpen={showStatusModal}
          onClose={() => {
            setShowStatusModal(false);
            setSelectedOrder(null);
          }}
          order={selectedOrder}
          onUpdated={handleOrderUpdate}
        />
      )}

      {/* Payment Proofs Modal */}
      {selectedOrder && (
        <AdminPaymentProofs
          isOpen={showProofsModal}
          onClose={() => {
            setShowProofsModal(false);
            setSelectedOrder(null);
          }}
          order={selectedOrder}
        />
      )}
    </>
  );
}