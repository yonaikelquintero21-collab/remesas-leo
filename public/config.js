/**
 * CONFIGURACIÓN PRINCIPAL DE REMESAS LEO
 * Edita este archivo con tus datos reales: nombre de marca, número de WhatsApp,
 * métodos autorizados de recepción, países disponibles y tasas del día.
 */
export const REMESA_CONFIG = {
  brandName: "NexoGlobal",
  tagline: "Corredor internacional de remesas · Tarifa única del 5%",
  // Número de WhatsApp y Teléfono con código de país, sin "+" ni espacios (ej: 13055550199)
  whatsappNumber: "13055550199",
  contactPhoneDisplay: "+1 (305) 555-0199",
  telegramHandle: "nexoglobal_oficial",
  contactEmail: "soporte@nexoglobal.com",
  scheduleText: "Lunes a Sábado · 8:00 a.m. – 8:00 p.m. (EST)",
  minAmountUSD: 10,
  maxAmountUSD: 5000,
  rateUpdatedLabel: "Tasas actualizadas hoy · Confirmación inmediata al enviar tu orden",

  // Métodos con los que el cliente envía el dinero (tarifa única del 5%)
  incomingMethods: [
    {
      id: "zelle",
      name: "Zelle (Estados Unidos)",
      feePercent: 5,
      feeFixed: 0,
      instructions: "Te compartimos el titular y correo Zelle verificado al confirmar tu orden.",
      badge: "5% · Inmediato"
    },
    {
      id: "bank_us",
      name: "Transferencia Bancaria EE. UU. (ACH / Wire)",
      feePercent: 5,
      feeFixed: 0,
      instructions: "Disponible para transferencias locales e internacionales en dólares.",
      badge: "5% comisión"
    },
    {
      id: "bizum_sepa",
      name: "Bizum / Transferencia SEPA (España)",
      feePercent: 5,
      feeFixed: 0,
      instructions: "Recepción ágil desde cualquier banco en España vía Bizum o IBAN SEPA.",
      badge: "5% · España"
    },
    {
      id: "interac",
      name: "Interac e-Transfer (Canadá)",
      feePercent: 5,
      feeFixed: 0,
      instructions: "Envío directo desde tu banca canadiense por Interac e-Transfer.",
      badge: "5% · Canadá"
    },
    {
      id: "spei_mx",
      name: "Transferencia SPEI (México)",
      feePercent: 5,
      feeFixed: 0,
      instructions: "Acreditación rápida desde cualquier banco mexicano mediante CLABE SPEI.",
      badge: "5% · México"
    },
    {
      id: "nequi_co",
      name: "Nequi / Bancolombia (Colombia)",
      feePercent: 5,
      feeFixed: 0,
      instructions: "Transferencia local en Colombia con verificación inmediata.",
      badge: "5% · Colombia"
    },
    {
      id: "yape_pe",
      name: "Yape / BCP / Interbank (Perú)",
      feePercent: 5,
      feeFixed: 0,
      instructions: "Recepción rápida desde billeteras y bancos peruanos.",
      badge: "5% · Perú"
    },
    {
      id: "paypal",
      name: "PayPal",
      feePercent: 5,
      feeFixed: 0,
      instructions: "Procesamiento seguro vía PayPal con tarifa única del 5%.",
      badge: "5% comisión"
    }
  ],

  // 7 países habilitados: Colombia, Venezuela, Estados Unidos, Perú, España, Canadá y México
  destinations: [
    {
      code: "CO",
      country: "Colombia",
      currency: "COP",
      currencyName: "Pesos Colombianos",
      ratePerUSD: 4180,
      decimals: 0,
      deliveryTime: "10 – 25 min",
      payoutMethods: ["Nequi", "Daviplata", "Bancolombia", "Banco de Bogotá"],
      requiredFields: "Nombre completo, Cédula, N° Nequi/Daviplata o Cuenta bancaria"
    },
    {
      code: "VE",
      country: "Venezuela",
      currency: "VES",
      currencyName: "Bolívares",
      ratePerUSD: 44.8,
      decimals: 2,
      deliveryTime: "10 – 25 min",
      payoutMethods: ["Pago Móvil", "Banesco", "Mercantil", "Banco de Venezuela"],
      requiredFields: "Nombre completo, Cédula, Teléfono (Pago Móvil) o N° de cuenta y Banco"
    },
    {
      code: "US",
      country: "Estados Unidos",
      currency: "USD",
      currencyName: "Dólares Estadounidenses",
      ratePerUSD: 1.0,
      decimals: 2,
      deliveryTime: "10 – 20 min",
      payoutMethods: ["Zelle", "Transferencia ACH", "Chase / Bank of America / Wells Fargo"],
      requiredFields: "Nombre completo, Correo o teléfono Zelle, o N° de cuenta y Routing"
    },
    {
      code: "PE",
      country: "Perú",
      currency: "PEN",
      currencyName: "Soles Peruanos",
      ratePerUSD: 3.72,
      decimals: 2,
      deliveryTime: "15 – 30 min",
      payoutMethods: ["Yape", "Plin", "BCP", "Interbank", "BBVA"],
      requiredFields: "Nombre completo, DNI, N° Yape/Plin o Cuenta / CCI"
    },
    {
      code: "ES",
      country: "España",
      currency: "EUR",
      currencyName: "Euros",
      ratePerUSD: 0.92,
      decimals: 2,
      deliveryTime: "15 – 35 min",
      payoutMethods: ["Bizum", "Transferencia SEPA", "BBVA / Santander / CaixaBank"],
      requiredFields: "Nombre completo, DNI/NIE, N° Bizum o IBAN europeo"
    },
    {
      code: "CA",
      country: "Canadá",
      currency: "CAD",
      currencyName: "Dólares Canadienses",
      ratePerUSD: 1.38,
      decimals: 2,
      deliveryTime: "15 – 35 min",
      payoutMethods: ["Interac e-Transfer", "RBC / TD / Scotiabank"],
      requiredFields: "Nombre completo, Correo o teléfono registrado en Interac"
    },
    {
      code: "MX",
      country: "México",
      currency: "MXN",
      currencyName: "Pesos Mexicanos",
      ratePerUSD: 19.65,
      decimals: 2,
      deliveryTime: "10 – 30 min",
      payoutMethods: ["SPEI (CLABE)", "BBVA", "Banorte", "Santander", "Nu México"],
      requiredFields: "Nombre completo, Banco destino y CLABE interbancaria (18 dígitos)"
    }
  ]
};
