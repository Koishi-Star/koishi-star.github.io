<script setup lang="ts">
// A fixed skyline keeps the first paint and every re-render identical.
const pines = Array.from({ length: 95 }, (_, i) => {
  const x = i * 10 + 3 * Math.sin(i * 13)
  const y = 227 - 24 * Math.sin(x / 130 + 1) - 0.057 * x
  return `translate(${x} ${y}) scale(${0.22 + 0.19 * Math.sin(i * 31) ** 2})`
})
</script>

<template>
  <svg class="landscape" viewBox="0 0 960 260" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <path id="pine" d="M0-96 -8-68 -4-70 -15-49 -9-51 -21-30 -13-33 -26-9 -3-14 -2 2 2 2 3-14 24-9 13-32 20-30 9-52 15-49 5-70 8-68Z" />
      <linearGradient id="mist" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".27"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient>
    </defs>
    <circle cx="679" cy="96" r="40" fill="var(--sun)" />
    <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
      <path d="M515 78q8-1 11 5 3-8 12-10m11-13q6 0 8 4 3-6 9-6m-4 36q5 0 8 4 2-5 8-6"/>
    </g>
    <path fill="url(#mist)" d="M0 171 70 156 110 160 191 133 245 152 284 147 337 166 406 142 433 145 534 110 560 118 594 109 642 126 704 105 731 108 805 76 831 85 879 69 960 100V250H0Z"/>
    <path fill="url(#mist)" d="M0 169 63 159 146 181 227 174 276 183 384 162 456 174 527 158 556 161 621 136 687 150 765 116 826 122 869 105 960 88V245H0Z"/>
    <path fill="currentColor" opacity=".17" d="M0 189Q95 174 241 212T530 187Q605 153 713 165T960 121V260H0Z"/>
    <g fill="currentColor" opacity=".36">
      <use v-for="(transform,i) in pines" :key="i" href="#pine" :transform="transform" />
      <path d="M0 200Q75 185 258 211T550 210Q730 161 850 159L960 164V260H0Z"/>
    </g>
    <path fill="var(--paper)" opacity=".65" d="M0 217Q190 209 349 222T696 212L960 227V260H0Z"/>
    <g fill="currentColor">
      <path d="M0 212Q38 205 104 226T286 246L364 260H0ZM412 260Q546 246 643 206T810 177L960 141V260Z"/>
      <use href="#pine" transform="translate(651 212) scale(.55)"/><use href="#pine" transform="translate(678 202) scale(.8)"/>
      <use href="#pine" transform="translate(816 188) scale(1.05)"/><use href="#pine" transform="translate(848 184) scale(.68)"/><use href="#pine" transform="translate(882 185) scale(1.22)"/>
      <use href="#pine" transform="translate(910 178) scale(.92)"/><use href="#pine" transform="translate(953 176) scale(1.48)"/>
      <use href="#pine" transform="translate(40 221) scale(.76)"/><use href="#pine" transform="translate(71 228) scale(.56)"/>
      <path d="M704 201V159L732 130 788 159V191Z"/>
      <path fill="var(--wall)" d="M704 194V159L731 131 755 159V189Z"/>
      <path d="M695 164 729 124H771L800 162H753L729 133 703 164ZM762 139V116H771V139Z"/>
      <path fill="var(--sun)" d="M718 166h13v14h-13zM763 166h8v11h-8zM778 166h7v11h-7z"/>
      <path stroke="currentColor" stroke-width="2" d="M724 166v15m-7-8h15m9 15v-21h7v21"/>
      <path d="M699 194Q772 173 833 178L960 156V260H570Z"/>
    </g>
    <path d="M740 185C681 208 807 208 669 260H727C802 209 710 208 744 185" fill="var(--wall)" opacity=".65"/>
  </svg>
</template>
