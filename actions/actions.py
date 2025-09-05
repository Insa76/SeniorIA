from rasa_sdk import Action
from rasa_sdk.events import SlotSet
from twilio.rest import Client
import os

class ActionSendEmergencySMS(Action):
    def name(self) -> str:
        return "action_send_emergency_sms"

    async def run(self, dispatcher, tracker, domain):
        # Configura Twilio (usa variables de entorno en producción)
        account_sid = os.getenv("TWILIO_ACCOUNT_SID")
        auth_token = os.getenv("TWILIO_AUTH_TOKEN")
        from_number = "+14155238886"
        to_number = "+543624745181"

        client = Client(account_sid, auth_token)

        try:
            message = client.messages.create(
                body="🚨 Emergencia: El usuario necesita ayuda médica inmediata.",
                from_=from_number,
                to=to_number
            )
            dispatcher.utter_message(text="Ya he notificado a tu familia. Están en camino.")
        except Exception as e:
            dispatcher.utter_message(text="No pude enviar el mensaje, pero sigue aquí.")
            print("Error al enviar SMS:", e)

        return []