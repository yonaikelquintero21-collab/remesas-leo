# PulsoEnvío — Página de Remesas

Proyecto independiente para gestionar solicitudes de remesas: los clientes cotizan su envío, ven la tasa del día, completan los datos del destinatario y envían la orden lista por WhatsApp con un código de referencia.

## Estructura

- `server.js`: servidor Node.js ligero sin dependencias externas.
- `public/config.js`: archivo principal donde editas tu marca, WhatsApp, tasas del día, países y métodos de pago.
- `public/index.html`, `public/styles.css`, `public/app.js`: interfaz web responsiva con calculadora y generador de órdenes.
- `vercel.json`: configuración lista para desplegar en Vercel.

## Cómo ejecutarlo localmente

```bash
npm run dev
```

Luego abre `http://localhost:3000` en tu navegador.

## Cómo personalizar tus datos

Abre `public/config.js` y cambia:
1. `brandName`: el nombre de tu negocio.
2. `whatsappNumber`: tu número de WhatsApp con código de país (sin `+` ni espacios).
3. `incomingMethods`: los métodos con los que te pagan a ti (Zelle, Binance, efectivo, etc.).
4. `destinations`: los países y las tasas que ofreces cada día.
