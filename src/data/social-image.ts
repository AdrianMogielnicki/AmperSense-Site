import sharp from 'sharp';



// Brand artwork for link previews. The chart is illustrative.
export const socialImage = async (lang: 'pl' | 'en') => {
  const pl = lang === 'pl';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <radialGradient id="halo"><stop stop-color="#104e51"/><stop offset="1" stop-color="#0b1017"/></radialGradient>
      <linearGradient id="fill" x2="0" y2="1"><stop stop-color="#30dfbe" stop-opacity=".37"/><stop offset="1" stop-color="#30dfbe" stop-opacity="0"/></linearGradient>
      <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#6ed4c6" opacity=".23"/></pattern>
    </defs>
    <rect width="1200" height="630" fill="#0b1017"/>
    <circle cx="940" cy="314" r="500" fill="url(#halo)"/>
    <rect x="630" width="570" height="630" fill="url(#grid)"/>
    <g font-family="DejaVu Sans, Arial, sans-serif" fill="#f3f8fa">
      <path d="M75 110H94L106 79L126 135L137 110H162" fill="none" stroke="#38dec5" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="185" y="122" font-size="44" font-weight="bold">AmperSense</text>
      <text x="70" y="292" font-size="74" font-weight="bold">${pl ? 'Steruj ESP32' : 'Control ESP32'}</text>
      <text x="70" y="385" font-size="74" font-weight="bold" fill="#49e2c7">${pl ? 'z telefonu' : 'from Android'}</text>
      <text x="76" y="513" font-size="28" fill="#c1d1dc">${pl ? 'Android   /   BLE   /   MQTT' : 'Bluetooth LE   /   MQTT'}</text>
      <g transform="translate(735 71)">
        <rect width="388" height="488" rx="46" stroke="#49807f" stroke-width="3" fill="#0e171f"/>
        <rect x="147" y="21" width="94" height="7" rx="4" fill="#3b505e"/>
        <text x="34" y="90" font-size="26" font-weight="bold">ESP32</text>
        <circle cx="342" cy="80" r="8" fill="#46e7c7"/>
        <rect x="26" y="120" width="336" height="208" rx="24" fill="#182935"/>
        <text x="49" y="181" font-size="40" font-weight="bold">23.5 °C</text>
        <path d="M48 274L89 243L127 261L169 220L201 233L233 208L272 227L338 183V303H48Z" fill="url(#fill)"/>
        <path d="M48 274L89 243L127 261L169 220L201 233L233 208L272 227L338 183" fill="none" stroke="#48e4c6" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="338" cy="183" r="7" fill="#48e4c6"/>
        <rect x="26" y="348" width="336" height="106" rx="24" fill="#182935"/>
        <text x="49" y="413" font-size="30" font-weight="bold">LED</text>
        <rect x="249" y="378" width="90" height="46" rx="23" fill="#32d5b9"/>
        <circle cx="315" cy="401" r="17" fill="#11242b"/>
      </g>
    </g>
  </svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
