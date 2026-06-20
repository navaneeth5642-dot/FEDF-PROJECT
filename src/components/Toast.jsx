import React from 'react';

const ICON_MAP = {
  success: 'fa-circle-check',
  error: 'fa-circle-exclamation',
  info: 'fa-circle-info',
};

export default function Toast({ toast }) {
  if (!toast || !toast.show) return null;

  const iconClass = ICON_MAP[toast.type] || 'fa-circle-info';

  return (
    <div
      className={`toast toast-${toast.type}`}
      style={{ display: 'flex' }}
    >
      <i className={`fa-solid ${iconClass}`}></i>
      <span>{toast.message}</span>
    </div>
  );
}
