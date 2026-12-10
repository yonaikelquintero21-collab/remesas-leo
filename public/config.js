/**
 * CONFIGURACIÓN PRINCIPAL DE TU PÁGINA DE REMESAS
 * Edita este archivo con tus datos reales: nombre de marca, número de WhatsApp,
 * métodos donde recibes el dinero, países destino y tasas del día.
 */
export const REMESA_CONFIG = {
  brandName: "Remesas Leo",
  tagline: "Envíos directos, claros y sin complicaciones",
  // Número de WhatsApp con código de país, sin "+" ni espacios (ej: 13055550199)
  whatsappNumber: "13055550199",
  scheduleText: "Lunes a Sábado · 8:00 a.m. – 8:00 p.m.",
  minAmountUSD: 10,
  maxAmountUSD: 5000,
  rateUpdatedLabel: "Actualizado hoy · Tasa sujeta a confirmación al enviar",

  // Métodos con los que la gente te envía el dinero a ti (tarifa fija del 10% por servicio de remesa)
  incomingMethods: [
    {
      id: "zelle",
      name: "Zelle (USD)",
      feePercent: 10,
      feeFixed: 0,
      instructions: "Solicita el correo Zelle al confirmar tu orden por WhatsApp. Tarifa única del 10%.",
      badge: "10% comisión"
    },
    {
      id: "binance",
      name: "Binance Pay / USDT",
      feePercent: 10,
      feeFixed: 0,
      instructions: "Transferencia directa por Binance Pay ID o red TRC20 / BEP20. Tarifa única del 10%.",
      badge: "10% · Instantáneo"
    },
    {
      id: "bank_us",
      name: "Transferencia Bancaria (ACH / Wire)",
      feePercent: 10,
      feeFixed: 0,
      instructions: "Te compartimos los datos de cuenta al iniciar la solicitud. Tarifa única del 10%.",
      badge: "10% comisión"
    },
    {
      id: "paypal",
      name: "PayPal",
      feePercent: 10,
      feeFixed: 0,
      instructions: "Envío seguro por PayPal con tarifa única del 10%.",
      badge: "10% comisión"
    },
    {
      id: "cash",
      name: "Efectivo (Entrega personal)",
      feePercent: 10,
      feeFixed: 0,
      instructions: "Coordinamos punto de entrega seguro según tu ciudad. Tarifa única del 10%.",
      badge: "10% · Cita"
    }
  ],

  // Países y monedas a las que tú envías el dinero al destinatario final
  destinations: [
    {
      code: "VE",
      country: "Venezuela",
      currency: "VES",
      currencyName: "Bolívares",
      ratePerUSD: 44.8, // 1 USD = X VES (ajusta a tu tasa real)
      decimals: 2,
      deliveryTime: "10 – 25 min",
      payoutMethods: ["Pago Móvil", "Transferencia Bancaria (Banesco / Mercantil / BDV)"],
      requiredFields: "Nombre completo, Cédula, Teléfono (Pago Móvil) o N° de cuenta y Banco"
    },
    {
      code: "CO",
      country: "Colombia",
      currency: "COP",
      currencyName: "Pesos Colombianos",
      ratePerUSD: 4180,
      decimals: 0,
      deliveryTime: "15 – 30 min",
      payoutMethods: ["Nequi", "Daviplata", "Bancolombia", "Cuenta Bancaria"],
      requiredFields: "Nombre completo, Cédula, N° de Nequi/Daviplata o Cuenta Bancolombia"
    },
    {
      code: "DO",
      country: "República Dominicana",
      currency: "DOP",
      currencyName: "Pesos Dominicanos",
      ratePerUSD: 59.2,
      decimals: 2,
      deliveryTime: "15 – 40 min",
      payoutMethods: ["Banreservas", "Banco Popular", "BHD León"],
      requiredFields: "Nombre completo, Cédula, Banco y N° de cuenta"
    },
    {
      code: "PE",
      country: "Perú",
      currency: "PEN",
      currencyName: "Soles",
      ratePerUSD: 3.72,
      decimals: 2,
      deliveryTime: "15 – 35 min",
      payoutMethods: ["Yape", "Plin", "BCP", "Interbank", "BBVA"],
      requiredFields: "Nombre completo, DNI, N° Yape/Plin o Cuenta / CCI"
    },
    {
      code: "MX",
      country: "México",
      currency: "MXN",
      currencyName: "Pesos Mexicanos",
      ratePerUSD: 19.65,
      decimals: 2,
      deliveryTime: "15 – 40 min",
      payoutMethods: ["SPEI (CLABE)", "BBVA", "Banorte", "Mercado Pago"],
      requiredFields: "Nombre completo, Banco y CLABE interbancaria (18 dígitos)"
    },
    {
      code: "EC",
      country: "Ecuador",
      currency: "USD",
      currencyName: "Dólares (USD)",
      ratePerUSD: 0.96,
      decimals: 2,
      deliveryTime: "20 – 45 min",
      payoutMethods: ["Banco Pichincha", "Banco Guayaquil", "Produbanco"],
      requiredFields: "Nombre completo, Cédula, Tipo y N° de cuenta bancaria"
    }
  ]
};
