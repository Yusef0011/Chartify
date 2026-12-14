
import {
    createContext,
    useCallback,
    useContext,
    useState,
    ReactNode,
  } from "react";
  
  import "./Notification.scss";
  
  export type NotificationType =
    | "success"
    | "error"
    | "warning"
    | "info";
  
  interface Notification {
    id: string;
    type: NotificationType;
    title: string;
    message: string;
    action?: {
      label: string;
      onClick: () => void;
    };
  }
  
  interface ConfirmOptions {
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    danger?: boolean;
  }
  
  interface InputOptions {
    title: string;
    message: string;
    placeholder?: string;
    confirmText?: string;
    cancelText?: string;
  }
  
  interface NotificationContextType {
    notify: (
      type: NotificationType,
      title: string,
      message: string,
      action?: {
        label: string;
        onClick: () => void;
      }
    ) => void;
  
    confirmAction: (options: ConfirmOptions) => Promise<boolean>;
  
    promptInput: (options: InputOptions) => Promise<string | null>;
  }
  
  const NotificationContext =
    createContext<NotificationContextType | null>(null);
  
  export function NotificationProvider({
    children,
  }: {
    children: ReactNode;
  }) {
    const [notifications, setNotifications] = useState<Notification[]>([]);
  
    const [confirmation, setConfirmation] = useState<{
      options: ConfirmOptions;
      resolve: (result: boolean) => void;
    } | null>(null);
  
    const [inputDialog, setInputDialog] = useState<{
      options: InputOptions;
      value: string;
      resolve: (value: string | null) => void;
    } | null>(null);
  
    const removeNotification = useCallback((id: string) => {
      setNotifications((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }, []);
  
    const notify = useCallback(
      (
        type: NotificationType,
        title: string,
        message: string,
        action?: {
          label: string;
          onClick: () => void;
        }
      ) => {
        const id = crypto.randomUUID();
  
        setNotifications((prev) => [
          ...prev,
          { id, type, title, message, action },
        ]);
  
        window.setTimeout(() => {
            removeNotification(id);
          }, 5000);
      },
      [removeNotification]
    );
  
    const confirmAction = useCallback((options: ConfirmOptions) => {
      return new Promise<boolean>((resolve) => {
        setConfirmation({ options, resolve });
      });
    }, []);
  
    const promptInput = useCallback((options: InputOptions) => {
      return new Promise<string | null>((resolve) => {
        setInputDialog({
          options,
          value: "",
          resolve,
        });
      });
    }, []);
  
    const closeConfirmation = (result: boolean) => {
      confirmation?.resolve(result);
      setConfirmation(null);
    };
  
    const closeInputDialog = (result: string | null) => {
      inputDialog?.resolve(result);
      setInputDialog(null);
    };
  
    return (
      <NotificationContext.Provider
        value={{ notify, confirmAction, promptInput }}
      >
        {children}
  
        <div className="notification-container">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`notification notification-${notification.type}`}
            >
              <div className="notification-indicator" />
  
              <div className="notification-content">
                <strong>{notification.title}</strong>
                <p>{notification.message}</p>
              </div>
  
              {notification.action && (
                <button
                  className="notification-action"
                  onClick={() => {
                    notification.action?.onClick();
                    removeNotification(notification.id);
                  }}
                >
                  {notification.action.label}
                </button>
              )}
  
              <button
                className="notification-close"
                onClick={() =>
                  removeNotification(notification.id)
                }

                
              >
                ×
              </button>

              {notification.action && (
  <div className="notification-progress">
    <div className="notification-progress-bar" />
  </div>
)}
            </div>
          ))}
        </div>
  
        {confirmation && (
          <div
            className="confirmation-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeConfirmation(false);
              }
            }}
          >
            <div
              className="confirmation-dialog"
              role="alertdialog"
              aria-modal="true"
            >
              <div className="confirmation-icon">
                {confirmation.options.danger ? "!" : "?"}
              </div>
  
              <h2>{confirmation.options.title}</h2>
              <p>{confirmation.options.message}</p>
  
              <div className="confirmation-actions">
                <button
                  className="confirmation-cancel"
                  onClick={() => closeConfirmation(false)}
                >
                  {confirmation.options.cancelText || "Cancel"}
                </button>
  
                <button
                  className={
                    confirmation.options.danger
                      ? "confirmation-danger"
                      : "confirmation-accept"
                  }
                  onClick={() => closeConfirmation(true)}
                >
                  {confirmation.options.confirmText || "Confirm"}
                </button>
              </div>
            </div>
          </div>
        )}
  
        {inputDialog && (
          <div
            className="confirmation-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeInputDialog(null);
              }
            }}
          >
            <div className="confirmation-dialog input-dialog">
              <div className="confirmation-icon">✎</div>
  
              <h2>{inputDialog.options.title}</h2>
              <p>{inputDialog.options.message}</p>
  
              <input
                autoFocus
                className="notification-input"
                value={inputDialog.value}
                placeholder={
                  inputDialog.options.placeholder || "Enter a name..."
                }
                onChange={(event) =>
                  setInputDialog((prev) =>
                    prev
                      ? { ...prev, value: event.target.value }
                      : null
                  )
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    const value = inputDialog.value.trim();
                    if (value) closeInputDialog(value);
                  }
  
                  if (event.key === "Escape") {
                    closeInputDialog(null);
                  }
                }}
              />
  
              <div className="confirmation-actions">
                <button
                  className="confirmation-cancel"
                  onClick={() => closeInputDialog(null)}
                >
                  {inputDialog.options.cancelText || "Cancel"}
                </button>
  
                <button
                  className="confirmation-accept"
                  disabled={!inputDialog.value.trim()}
                  onClick={() =>
                    closeInputDialog(inputDialog.value.trim())
                  }
                >
                  {inputDialog.options.confirmText || "Continue"}
                </button>
              </div>
            </div>
          </div>
        )}
      </NotificationContext.Provider>
    );
  }
  
  export function useNotification() {
    const context = useContext(NotificationContext);
  
    if (!context) {
      throw new Error(
        "useNotification must be used inside NotificationProvider"
      );
    }
  
    return context;
  }
  