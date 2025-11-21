export const customSwalStyles = `
  .swal2-popup-custom {
    z-index: 99999 !important;
    border-radius: 16px !important;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25) !important;
    font-family: 'Roboto', 'Helvetica', 'Arial', sans-serif !important;
  }

  .swal2-container {
    z-index: 99998 !important;
  }

  .swal2-backdrop-show {
    z-index: 99997 !important;
  }

  .swal2-title-custom {
    font-size: 1.5rem !important;
    font-weight: 600 !important;
    color: #1f2937 !important;
    margin-bottom: 1rem !important;
  }

  .swal2-html-container-custom {
    font-size: 0.95rem !important;
    line-height: 1.5 !important;
    color: #4b5563 !important;
  }

  .swal2-confirm-btn {
    background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%) !important;
    color: white !important;
    border: none !important;
    border-radius: 12px !important;
    padding: 16px 32px !important;
    font-weight: 700 !important;
    font-size: 15px !important;
    cursor: pointer !important;
    outline: none !important;
    box-shadow: 0 8px 20px 0 rgba(220, 38, 38, 0.35), 0 4px 6px -1px rgba(220, 38, 38, 0.1) !important;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
    text-transform: none !important;
    letter-spacing: 0.25px !important;
    min-width: 140px !important;
    position: relative !important;
    overflow: hidden !important;
  }

  .swal2-confirm-btn:before {
    content: '' !important;
    position: absolute !important;
    top: 0 !important;
    left: -100% !important;
    width: 100% !important;
    height: 100% !important;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent) !important;
    transition: left 0.5s !important;
  }

  .swal2-confirm-btn:hover {
    background: linear-gradient(135deg, #b91c1c 0%, #991b1b 100%) !important;
    transform: translateY(-3px) !important;
    box-shadow: 0 12px 30px 0 rgba(220, 38, 38, 0.45), 0 8px 16px -4px rgba(220, 38, 38, 0.2) !important;
  }

  .swal2-confirm-btn:hover:before {
    left: 100% !important;
  }

  .swal2-confirm-btn:active {
    transform: translateY(-1px) !important;
    box-shadow: 0 6px 16px 0 rgba(220, 38, 38, 0.4) !important;
  }

  .swal2-cancel-btn {
    background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) !important;
    color: #475569 !important;
    border: 2px solid #e2e8f0 !important;
    border-radius: 12px !important;
    padding: 16px 32px !important;
    font-weight: 600 !important;
    font-size: 15px !important;
    margin-right: 16px !important;
    cursor: pointer !important;
    outline: none !important;
    box-shadow: 0 4px 12px 0 rgba(71, 85, 105, 0.1), 0 2px 4px -1px rgba(71, 85, 105, 0.06) !important;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
    text-transform: none !important;
    letter-spacing: 0.25px !important;
    min-width: 140px !important;
    position: relative !important;
    overflow: hidden !important;
  }

  .swal2-cancel-btn:before {
    content: '' !important;
    position: absolute !important;
    top: 0 !important;
    left: -100% !important;
    width: 100% !important;
    height: 100% !important;
    background: linear-gradient(90deg, transparent, rgba(71, 85, 105, 0.05), transparent) !important;
    transition: left 0.5s !important;
  }

  .swal2-cancel-btn:hover {
    background: linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%) !important;
    border-color: #cbd5e1 !important;
    color: #334155 !important;
    transform: translateY(-2px) !important;
    box-shadow: 0 8px 20px 0 rgba(71, 85, 105, 0.15), 0 4px 8px -2px rgba(71, 85, 105, 0.1) !important;
  }

  .swal2-cancel-btn:hover:before {
    left: 100% !important;
  }

  .swal2-cancel-btn:active {
    transform: translateY(0px) !important;
    box-shadow: 0 4px 12px 0 rgba(71, 85, 105, 0.12) !important;
  }

  .swal2-actions {
    margin-top: 36px !important;
    gap: 16px !important;
    justify-content: center !important;
    padding: 0 24px 8px 24px !important;
    flex-direction: row-reverse !important;
  }

  .swal2-icon.swal2-warning {
    border-color: #f59e0b !important;
    color: #f59e0b !important;
  }

  .swal2-icon.swal2-success {
    border-color: #10b981 !important;
    color: #10b981 !important;
  }

  .swal2-icon.swal2-error {
    border-color: #ef4444 !important;
    color: #ef4444 !important;
  }

  @keyframes pulse {
    0% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.1); opacity: 0.8; }
    100% { transform: scale(1); opacity: 1; }
  }
`;