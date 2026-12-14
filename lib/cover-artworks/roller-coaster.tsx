const rail = "M-50 512 C65 512 138 220 297 220 C456 220 467 543 687 543 C925 543 968 119 725 119 C519 119 537 524 798 524 C977 524 1061 400 1250 423";

export function RollerCoaster() {
  return (
    <svg width="1200" height="675" viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#122041" />
          <stop offset="0.52" stopColor="#30617c" />
          <stop offset="0.82" stopColor="#ffa875" />
        </linearGradient>
      </defs>
      <rect width="1200" height="675" fill="url(#dusk)" />
      <g fill="#fff0ce">
        <circle cx="268" cy="231" r="148" fill="#ffce82" />
        {[[77, 142], [378, 56], [441, 225], [631, 70], [750, 255], [827, 42], [967, 151], [1122, 92]].map(([x, y]) => (
          <path key={x} transform={`translate(${x} ${y})`} d="M0-12L3-3 11 0 3 3 0 12-3 3-11 0-3-3Z" />
        ))}
        {Array.from({ length: 52 }, (_, i) => (
          <circle key={i} cx={(i * 347) % 1200} cy={20 + (i * i * 47) % 310} r={i % 3 === 0 ? 2.6 : 1.5} />
        ))}
      </g>
      <g transform="translate(526 112)">
        <path fill="#ff7454" d="M-11 47C-24 29-47 8-43-15C-37-60 37-60 43-15C47 8 24 29 11 47Z" />
        <path fill="#fff0c7" d="M-6 47C-26 4-39-40 0-47C39-40 26 4 6 47Z" />
        <path fill="#f4493d" d="M0-47Q-16-30-2 47H2Q16-30 0-47Z" />
        <path fill="#ffca74" d="M-10 55H10L7 70H-7Z" />
      </g>
      <path fill="#28516b" d="M0 383L107 311 265 409 378 341 494 426 670 348 715 382 841 299 962 407 1110 319 1200 370V675H0Z" />
      <g transform="translate(1056 326) scale(0.92)">
        <path d="M-74 220L0 0 74 220" fill="none" stroke="#ffd88a" strokeWidth="12" />
        <circle r="129" stroke="#ffd88a" strokeWidth="6" fill="none" />
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 30})`}>
            <path d="M0 0V-129" stroke="#ffe3ae" strokeWidth="3" />
            <circle cy="-129" r="13" fill={i % 2 ? "#ff7654" : "#ffdf86"} />
          </g>
        ))}
        <circle r="21" fill="#fb6142" />
        <circle r="10" fill="#ffe9b9" />
      </g>
      <path fill="#183c51" d="M0 428Q85 360 233 448T534 465T768 454T1042 496L1200 372V675H0Z" />
      <g stroke="#12273c" fill="none">
        <path strokeWidth="11" d="M38 458V651M121 347V651M209 254V651M297 220V651M383 260V651M472 392V651M560 504V651M654 542V651M776 523V651M883 511V651M993 476V651M1103 437V651" />
        <path strokeWidth="6" d="M22 629L297 233 565 629M103 629L297 347 494 629M183 629L297 465 413 629M525 635L632 177M969 635L852 174" />
        <path d={rail} strokeWidth="39" />
        <path d={rail} stroke="#f24438" strokeWidth="32" />
        <path d={rail} stroke="#812938" strokeWidth="18" />
        <path d={rail} stroke="#ff7950" strokeWidth="18" strokeDasharray="5 15" />
        <path d={rail} stroke="#ffe6a2" strokeWidth="5" transform="translate(0 -14)" />
      </g>
      {[[226, 240, -29], [293, 220, -2], [362, 240, 33], [417, 297, 54]].map(([x, y, angle]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`}>
          <path d="M-10-46V-60L-27-68-35-87M-10-60L7-68 15-89" stroke="#11233c" strokeWidth="8" strokeLinecap="round" fill="none" />
          <circle cx="-10" cy="-73" r="11" fill="#11233c" />
          <path d="M-32-57L-14-49H33L25-24H-27Z" fill="#ffb631" stroke="#12273c" strokeWidth="5" />
          <path d="M-26-43H29" stroke="#fff5c8" strokeWidth="6" />
          <circle cx="-17" cy="-22" r="8" fill="#11233c" />
          <circle cx="17" cy="-22" r="8" fill="#11233c" />
        </g>
      ))}
      <path d="M0 554Q80 509 189 579Q310 524 462 599Q659 555 804 610Q919 532 1001 581Q1133 512 1200 536V675H0Z" fill="#0e2134" />
      <path d="M-20 600Q210 674 400 620T814 622T1220 570" fill="none" stroke="#ffce71" strokeWidth="7" strokeLinecap="round" strokeDasharray="1 24" />
    </svg>
  );
}
