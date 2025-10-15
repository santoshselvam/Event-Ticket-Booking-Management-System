import pywhatkit as kit
import sys
import datetime

def send_whatsapp_message(phone_number, message):
    now = datetime.datetime.now()
    hours, minutes = now.hour, now.minute + 2  # Schedule 2 minutes ahead

    try:
        kit.sendwhatmsg(f"+91{phone_number}", message, hours, minutes)
        print("Message sent successfully")
    except Exception as e:
        print(f"Failed to send message: {e}")

if __name__ == "__main__":
    phone_number = sys.argv[1]
    event_name = sys.argv[2]
    seat_number = sys.argv[3]
    date = sys.argv[4]
    location = sys.argv[5]
    
    ticket_message = f"🎟️ Your Event Ticket 🎟️\nEvent: {event_name}\nSeat: {seat_number}\nDate: {date}\nLocation: {location}\nEnjoy the event!"
    
    send_whatsapp_message(phone_number, ticket_message)
