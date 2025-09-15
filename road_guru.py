import cv2
import winsound
import time
import threading
import tkinter as tk
from tkinter import messagebox

# Haarcascade
eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_eye.xml')

# Globals
monitoring = False
inactive_start_time = None
beeping = False
beep_delay = 1.5  # seconds


def beep_loop():
    """Loop to play beep while inactive."""
    global beeping, monitoring
    while beeping and monitoring:
        winsound.Beep(2000, 500)
        time.sleep(0.5)


def monitor_driver():
    """Capture video and detect eyes in a separate OpenCV window."""
    global monitoring, inactive_start_time, beeping

    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        messagebox.showerror("Error", "Could not access camera.")
        monitoring = False
        return

    while monitoring:
        ret, frame = cap.read()
        if not ret:
            break

        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        eyes = eye_cascade.detectMultiScale(gray, 1.3, 5)

        # Draw boxes
        for (x, y, w, h) in eyes:
            cv2.rectangle(frame, (x, y), (x + w, y + h), (0, 255, 0), 2)

        # Logic for active/inactive
        if len(eyes) > 0:
            inactive_start_time = None
            if beeping:
                beeping = False
            status_text = "Driver Active"
            status_color = "green"
        else:
            if inactive_start_time is None:
                inactive_start_time = time.time()
            elapsed = time.time() - inactive_start_time
            status_text = "Driver Inactive!"
            status_color = "red"

            if elapsed >= beep_delay and not beeping:
                beeping = True
                threading.Thread(target=beep_loop, daemon=True).start()

        # Update status label in Tkinter safely
        def update_label():
            status_label.config(text=status_text, fg=status_color)

        status_label.after(0, update_label)

        # Show camera in OpenCV window
        cv2.imshow("Driver Monitor Camera", frame)

        if cv2.waitKey(1) & 0xFF == ord("q"):
            break

    cap.release()
    cv2.destroyAllWindows()
    inactive_start_time = None
    beeping = False
    monitoring = False


def start_monitor():
    global monitoring
    if not monitoring:
        monitoring = True
        threading.Thread(target=monitor_driver, daemon=True).start()
        status_label.config(text="Monitoring Started", fg="blue")
    else:
        messagebox.showinfo("Info", "Already monitoring.")


def stop_monitor():
    global monitoring, beeping
    if monitoring:
        monitoring = False
        beeping = False
        status_label.config(text="Monitoring Stopped", fg="black")
    else:
        messagebox.showinfo("Info", "Monitoring is not active.")


# Tkinter GUI
root = tk.Tk()
root.title("Road-Guru Driver Monitor")
root.geometry("400x200")
root.configure(bg="#202124")

frame = tk.Frame(root, bg="#202124")
frame.pack(expand=True)

heading = tk.Label(frame, text="🚗 Road-Guru", font=("Segoe UI", 20, "bold"), fg="white", bg="#202124")
heading.grid(row=0, column=0, columnspan=2, pady=(0, 15))

status_label = tk.Label(frame, text="Click 'Let's Drive' to start", font=("Segoe UI", 14), fg="white", bg="#202124")
status_label.grid(row=1, column=0, columnspan=2, pady=(0, 20))

btn_style = {
    "font": ("Segoe UI", 12, "bold"),
    "width": 18,
    "height": 2,
    "bd": 0,
    "relief": "ridge",
    "cursor": "hand2"
}

start_btn = tk.Button(frame, text="start", bg="#4CAF50", fg="white",
                      activebackground="#45a049", **btn_style, command=start_monitor)
start_btn.grid(row=2, column=0, padx=10, pady=10)

stop_btn = tk.Button(frame, text="londe kadak hain", bg="#f44336", fg="white",
                     activebackground="#da190b", **btn_style, command=stop_monitor)
stop_btn.grid(row=2, column=1, padx=10, pady=10)

root.mainloop()