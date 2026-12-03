/* =====================================================================
   BRUCE 3D PRINTS - SETTINGS
   This is the only file you need to edit for prices and order alerts.
   Only change what is between the quote marks or the numbers.
   Keep the commas and quote marks exactly as they are.
   ===================================================================== */

const SETTINGS = {

  /* 1) WHERE ORDERS GO (required)
     Paste your Discord webhook link between the quotes. It looks like:
     https://discord.com/api/webhooks/123456789/abcdefg...
     Every order then lands in your private Discord channel and your
     phone buzzes. Step by step instructions were sent in the chat. */
  DISCORD_WEBHOOK: "https://discord.com/api/webhooks/1577879843067007059/k66fIO92aEDH_OVNBd-rq5XLEgdibeQnjGsmR1yP2cLZgLfXFXdx6DPwnnDJrs3GQCA4",

  /* 2) OPTIONAL extra phone ping with ntfy (can leave empty).
     Subscribe to this same topic name in the free ntfy app. The ping only
     shows a short summary and never the customer's phone or email. */
  NTFY_TOPIC: "",

  /* 3) PRICES (US dollars). Change these to what you really charge. */
  SIZES: [
    { label: "Small (up to about 3 in / 7 cm)", price: 5 },
    { label: "Medium (about 3 to 6 in)",        price: 10 },
    { label: "Large (about 6 to 10 in)",        price: 18 },
    { label: "Extra large (over 10 in)",        price: 30 },
  ],

  /* 4) COLOR SECTIONS on your website.
     Each filament appears in the section that matches its Type (set in the editor).
     "extra" is added once per print when a customer picks any color from that
     section. Any other type shows under "Other colors" with no extra charge. */
  SECTIONS: [
    { title: "Standard (PLA)", match: ["PLA"],  note: "Great for display pieces and decorations.",            extra: 0 },
    { title: "Durable (PETG)", match: ["PETG"], note: "Tougher, and handles heat and wear better.",           extra: 1 },
    { title: "Flexible (TPU)", match: ["TPU"],  note: "Bendy and rubbery. Good for cases, grips and gaskets.", extra: 2 },
  ],

  EXTRA_COLOR_FEE: 1,      // added per print for each color after the first
  DETAIL_MULTIPLIER: 1.2,  // price goes up 20% when "detailed or complicated" is checked
  MINIMUM_ORDER: 5,        // the lowest total price ever shown

  /* The customer sees a price RANGE, because it is only an estimate.
     0.90 and 1.20 mean "10% under to 20% over" the calculated price.
     Make both numbers closer to 1 for a tighter, lower-looking range. */
  RANGE_LOW: 0.90,
  RANGE_HIGH: 1.20,
};
