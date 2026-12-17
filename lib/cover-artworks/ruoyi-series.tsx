// The drawings share a 320 × 240 coordinate system inside a browser window.
const drawings = [
  // Guide: an open book with code on the right page.
  "M160 59Q110 19 19 35V199Q104 180 160 218Q215 180 301 199V35Q210 19 160 59V218M55 80L116 87M55 121L116 128M215 93L192 117L215 141M249 93L272 117L249 141",
  // Architecture: three application layers.
  "M160 13L301 76L160 139L19 76ZM19 119L160 182L301 119M19 162L160 225L301 162",
  // Routes: one entry and two destinations.
  "M44 120H100Q132 120 132 88V78Q132 43 166 43H264M132 93V161Q132 196 166 196H264M234 13L265 43L234 73M234 166L265 196L234 226M44 120a20 20 0 1 1-40 0a20 20 0 1 1 40 0",
  // Refresh queue.
  "M48 101A114 106 0 0 1 262 71L275 89M275 30V89H215M272 139A114 106 0 0 1 58 169L45 151M45 210V151H105M119 120H120M159 120H160M199 120H200",
  // Roles: a user and a key.
  "M139 81a46 46 0 1 1-92 0a46 46 0 1 1 92 0M13 211Q22 148 93 148Q164 148 173 211ZM222 96a33 33 0 1 1-66 0a33 33 0 1 1 66 0H304V123M268 96V118",
  // Authorization: shield and check mark.
  "M160 14Q206 43 259 49V108Q259 187 160 228Q61 187 61 108V49Q114 43 160 14ZM111 117L144 150L210 84",
  // Two separate tenants.
  "M15 208V77L72 37L129 77V208ZM191 208V77L248 37L305 77V208ZM160 10V230M72 104V112M72 159V199M248 104V112M248 159V199",
  // Department hierarchy.
  "M117 18H203V78H117ZM160 78V155M42 155V117H278V155M10 155H74V218H10ZM128 155H192V218H128ZM246 155H310V218H246Z",
  // Create user.
  "M166 73a55 55 0 1 1-110 0a55 55 0 1 1 110 0M16 219Q28 155 111 155Q194 155 206 219ZM249 62V158M201 110H297",
  // From table metadata to code.
  "M8 40H138V198H8ZM8 90H138M8 143H138M62 90V198M211 85L178 120L211 155M276 85L309 120L276 155M256 58L231 182",
  // Workflow: input, decision and outcomes.
  "M7 92H63V148H7ZM63 120H104M104 120L159 65L214 120L159 175ZM214 120H235V45H260M235 120V195H260M310 45a25 25 0 1 1-50 0a25 25 0 1 1 50 0M310 195a25 25 0 1 1-50 0a25 25 0 1 1 50 0",
];

const colors = ["#72d6bf", "#ffab85", "#a8bcff", "#ffce6e", "#cbb1f4"];
const ink = "#182e42";

export function RuoyiSeries({ name }: { name: string }) {
  const chapter = Number(name.split("-")[1]);
  const accent = colors[chapter % colors.length];
  return (
    <svg width="1200" height="675" viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="675" fill={ink} />
      <circle cx="600" cy="338" r="425" fill={accent} opacity="0.13" />
      <g stroke={accent} strokeWidth="8" fill="none">
        <path d="M0 218H118L203 303H360M0 338H360M0 458H118L203 373H360M1200 218H1082L997 303H840M1200 338H840M1200 458H1082L997 373H840" />
        {[118, 1082].map((x) => [218, 338, 458].map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="14" fill={ink} />
        )))}
      </g>
      <g stroke={ink} strokeWidth="10" strokeLinejoin="round">
        <rect x="308" y="145" width="640" height="435" rx="32" fill={accent} />
        <rect x="280" y="116" width="640" height="435" rx="32" fill="#fff8e8" />
        <path d="M280 182H920" />
        <path d="M314 150H315M344 150H345M374 150H375" strokeWidth="16" strokeLinecap="round" />
        <path d="M763 150H883" strokeLinecap="round" />
        <circle cx="600" cy="367" r="155" fill={accent} stroke="none" />
        <path d={drawings[chapter]} transform="translate(440 247)" strokeWidth="16" strokeLinecap="round" fill="none" />
      </g>
      {drawings.map((_, i) => (
        <rect key={i} x={428 + i * 32} y="620" width="24" height="9" rx="4" fill={i === chapter ? accent : "#627483"} />
      ))}
    </svg>
  );
}
