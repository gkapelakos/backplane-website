// Project square circuit boards onto the same isometric grid as the wordmark.
export function Backplane() {
    return (
        <svg viewBox="0 0 600 540" aria-hidden="true">
            <defs>
                <pattern id="grid" width="72" height="36" patternUnits="userSpaceOnUse">
                    <path d="M0 0 72 36M0 36 72 0" stroke="#9587fb" strokeWidth=".6" opacity=".38"/>
                </pattern>
                <radialGradient id="fade">
                    <stop stopColor="white"/>
                    <stop offset="1" stopColor="white" stopOpacity="0"/>
                </radialGradient>
                <mask id="field"><rect width="600" height="540" fill="url(#fade)"/></mask>
                <linearGradient id="plate" x2="1" y2="1">
                    <stop stopColor="#111321"/><stop offset=".6" stopColor="#282542"/><stop offset="1" stopColor="#6552bc"/>
                </linearGradient>
                <linearGradient id="edge">
                    <stop stopColor="#161523"/><stop offset=".5" stopColor="#564997"/>
                    <stop offset=".501" stopColor="#151424"/><stop offset="1" stopColor="#302964"/>
                </linearGradient>
                <pattern id="vents" width="7" height="16" patternUnits="userSpaceOnUse">
                    <rect width="3" height="13" fill="#080913"/>
                </pattern>
                <clipPath id="board"><path d="M-219 0 0-109 219 0 0 109Z"/></clipPath>
                <g id="traces" fill="none" stroke="#aa9aff" strokeWidth="1.15">
                    {Array.from({length: 7}, (_, i) => (
                        <path key={i} d={`M${76+i*8} ${-26+i*4} h32 l46 23 h35 l42 21`}/>
                    ))}
                    <path d="M22 -25v-22l54 -27v-35M-20 -24v-34l54 -27v-28M0 -34v-20l54 -27v-36"/>
                    <circle cx="76" cy="-109" r="3" fill="#eeeaff"/>
                    <circle cx="34" cy="-113" r="3"/>
                </g>
            </defs>
            <rect width="600" height="540" fill="url(#grid)" mask="url(#field)"/>
            <g stroke="#9384ea" strokeDasharray="3 6" opacity=".72">
                {[100,300,500].map(x => <path key={x} d={`M${x} 60V480`}/>)}
            </g>
            {[370,270,170].map((y,i) => (
                <g key={y} transform={`translate(300 ${y})`}>
                    <path d="M-200 0v21L0 121l200-100V0" fill="url(#edge)" stroke="#a195e4"/>
                    <path d="M-200 0 0-100 200 0 0 100Z" fill="url(#plate)" stroke="#c1b6ff" strokeWidth="1.6"/>
                    <path d="M-191 0 0-95.5 191 0 0 95.5Z" fill="url(#grid)" stroke="#7769cb"/>
                    <g clipPath="url(#board)" transform="matrix(.86 0 0 .86 0 0)">
                        <use href="#traces"/><use href="#traces" transform="scale(-1 -1)"/>
                    </g>
                    <g transform="translate(-190 10) skewY(26.565)">
                        <rect width="84" height="13" fill="url(#vents)"/>
                        {[126,140,154,168].map(x => <circle key={x} cx={x} cy="6" r="3" fill="#ded9ff"/>)}
                    </g>
                    <g transform="translate(15 98) skewY(-26.565)">
                        <rect width="120" height="13" fill="url(#vents)"/>
                        <path d="M142 6h30" stroke="#b09aff" strokeWidth="4"/>
                    </g>
                    {i === 2 && <>
                        <path d="M-76 0 0-38 76 0 0 38Z" stroke="#ebe9ff" fill="#6752d9"/>
                        <path d="M-65 -12v12L0 33 65 0v-12" fill="url(#edge)" stroke="#ccc5ff"/>
                        <path d="M-65 -12 0-45 65-12 0 21Z" fill="#a69aff" stroke="white"/>
                        <path d="M-29 -12 0-27 29-12 0 3Z" fill="#efeaff"/>
                    </>}
                </g>
            ))}
        </svg>
    );
}
