import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, HelpCircle, Save, X } from "lucide-react";

const VARIANT_STYLES = {
  warning: {
    iconWrap: "bg-amber-50 border-amber-100 text-amber-600",
    confirmBtn:
      "bg-gradient-to-r from-theme-red-start to-theme-red hover:opacity-95 text-white shadow-lg shadow-red-500/20",
    DefaultIcon: Save,
  },
  danger: {
    iconWrap: "bg-red-50 border-red-100 text-red-500",
    confirmBtn: "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-500/20",
    DefaultIcon: AlertTriangle,
  },
  primary: {
    iconWrap: "bg-blue-50 border-blue-100 text-blue-600",
    confirmBtn: "bg-gray-900 hover:bg-gray-800 text-white shadow-lg shadow-gray-900/15",
    DefaultIcon: HelpCircle,
  },
};

const ConfirmModal = ({
  isOpen = false,
  title = "Confirm Action",
  text = "",
  message = "",
  yesText,
  noText,
  confirmText = "Yes",
  cancelText = "No",
  isLoading = false,
  loadingText = "Processing...",
  variant = "warning",
  icon: CustomIcon = null,
  onYes,
  onNo,
  onConfirm,
  onCancel,
  onClose,
}) => {
  const handleYes = onYes || onConfirm;
  const handleNo = onNo || onCancel;
  const handleDismiss = onClose || handleNo;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape" && !isLoading && handleDismiss) {
        handleDismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, isLoading, handleDismiss]);

  if (!isOpen) return null;

  const style = VARIANT_STYLES[variant] || VARIANT_STYLES.warning;
  const Icon = CustomIcon || style.DefaultIcon;
  const bodyText = text || message;
  const yesLabel = yesText ?? confirmText;
  const noLabel = noText ?? cancelText;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={!isLoading ? handleDismiss : undefined}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl z-10 border border-gray-100">
          {/* Close button */}
          <button
            type="button"
            onClick={handleDismiss}
            disabled={isLoading}
            aria-label="Close modal"
            className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50 cursor-pointer">
            <X size={18} />
          </button>

          {/* Icon & Content */}
          <div className="flex flex-col items-center text-center">
            <div
              className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-4 shadow-sm ${style.iconWrap}`}>
              <Icon className="w-7 h-7" />
            </div>

            <h3
              id="confirm-modal-title"
              className="text-xl font-bold text-gray-900 mb-2">
              {title}
            </h3>

            {bodyText && (
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                {bodyText}
              </p>
            )}

            {/* Action Buttons */}
            <div className="flex items-center gap-3 w-full">
              <button
                type="button"
                onClick={handleNo}
                disabled={isLoading}
                className="flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-sm rounded-xl transition-colors disabled:opacity-50 cursor-pointer">
                {noLabel}
              </button>
              <button
                type="button"
                onClick={handleYes}
                disabled={isLoading}
                className={`flex-1 py-3 px-4 font-semibold text-sm rounded-xl transition-all disabled:opacity-50 cursor-pointer ${style.confirmBtn}`}>
                {isLoading ? loadingText : yesLabel}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ConfirmModal;
