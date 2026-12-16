/* Theory content, topics 7–12 (Cambridge IGCSE Chemistry 0620, 2026–2028). */
(function () {
  const X = window.SUPP_TAG;
  window.TOPICS.push(
  /* ======================= 7 ======================= */
  {
    id: 7, title: 'Acids, bases and salts', icon: '🧪', color: '#ff6b9a',
    intro: 'Properties of acids and bases, indicators and pH, oxides, and preparing salts.',
    sections: [
      { n: '7.1', title: 'Properties of acids and bases', html: `
<h4>Acids react with…</h4>
<ul><li><b>metals</b>: acid + metal → salt + hydrogen &nbsp; (Mg + 2HCl → MgCl₂ + H₂)</li>
<li><b>bases</b>: acid + base → salt + water &nbsp; (CuO + H₂SO₄ → CuSO₄ + H₂O)</li>
<li><b>carbonates</b>: acid + carbonate → salt + water + carbon dioxide &nbsp; (CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂)</li></ul>
<ul><li><b>Bases</b> are oxides or hydroxides of metals. <b>Alkalis</b> are soluble bases.</li>
<li>Bases react with <b>acids</b> (neutralisation) and alkalis react with <b>ammonium salts</b> when warmed, releasing <b>ammonia</b>: NH₄Cl + NaOH → NaCl + H₂O + NH₃.</li>
<li>Aqueous acids contain <b>H⁺</b> ions; aqueous alkalis contain <b>OH⁻</b> ions.</li>
<li>Neutralisation: <span class="eq">H⁺(aq) + OH⁻(aq) → H₂O(l)</span></li></ul>
<table class="data"><thead><tr><th>Indicator</th><th>Acid</th><th>Alkali</th></tr></thead><tbody>
<tr><td>litmus</td><td>red</td><td>blue</td></tr><tr><td>thymolphthalein</td><td>colourless</td><td>blue</td></tr>
<tr><td>methyl orange</td><td>red</td><td>yellow</td></tr></tbody></table>
<p><b>Universal indicator / pH</b>: pH 0–6 acidic (lower pH = more acidic, higher H⁺ concentration), pH 7 neutral, pH 8–14 alkaline (higher pH = more alkaline).</p>
<div class="widget" data-widget="ph"></div>
<div class="supp">${X}
<ul><li>Acids are <b>proton (H⁺) donors</b>; bases are <b>proton acceptors</b>.</li>
<li><b>Strong acid</b>: completely dissociated in aqueous solution, e.g. <span class="eq">HCl(aq) → H⁺(aq) + Cl⁻(aq)</span></li>
<li><b>Weak acid</b>: partially dissociated, e.g. <span class="eq">CH₃COOH(aq) ⇌ H⁺(aq) + CH₃COO⁻(aq)</span></li>
<li>At the same concentration, a weak acid has a <b>higher pH</b> and reacts more slowly (fewer H⁺ ions).</li></ul></div>` },
      { n: '7.2', title: 'Oxides', html: `
<ul><li><b>Acidic oxides</b> – oxides of <b>non-metals</b>, e.g. SO₂, CO₂. React with bases/alkalis.</li>
<li><b>Basic oxides</b> – oxides of <b>metals</b>, e.g. CuO, CaO. React with acids.</li></ul>
<div class="supp">${X}
<ul><li><b>Amphoteric oxides</b> react with <b>both acids and bases</b> to produce a salt and water.</li>
<li><b>Al₂O₃</b> and <b>ZnO</b> are amphoteric.</li></ul></div>` },
      { n: '7.3', title: 'Preparation of salts', html: `
<h4>Solubility rules</h4>
<ul><li>All <b>sodium, potassium and ammonium</b> salts are soluble.</li><li>All <b>nitrates</b> are soluble.</li>
<li><b>Chlorides</b> are soluble, except <b>lead</b> and <b>silver</b>.</li><li><b>Sulfates</b> are soluble, except <b>barium, calcium and lead</b>.</li>
<li><b>Carbonates</b> are insoluble, except sodium, potassium and ammonium.</li><li><b>Hydroxides</b> are insoluble, except sodium, potassium, ammonium and calcium (partially).</li></ul>
<div class="widget" data-widget="solubility"></div>
<h4>Soluble salts</h4>
<ol><li><b>Excess metal / insoluble base / insoluble carbonate</b> + acid: add the solid in excess to warm acid until no more reacts → <b>filter</b> off the excess solid → heat the filtrate to the <b>crystallisation point</b> → cool → filter off crystals, wash and dry.</li>
<li><b>Alkali + acid by titration</b> (for Na, K, NH₄⁺ salts): titrate with an indicator to find the volumes → repeat with the same volumes <b>without indicator</b> → crystallise.</li></ol>
<ul><li><b>Hydrated</b> substance: chemically combined with water. <b>Anhydrous</b>: contains no water.</li></ul>
<div class="supp">${X}
<ul><li><b>Insoluble salts</b> are made by <b>precipitation</b>: mix two solutions containing the ions → filter → wash the residue with distilled water → dry. e.g. BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq).</li>
<li><b>Water of crystallisation</b>: water molecules present in hydrated crystals, e.g. <b>CuSO₄·5H₂O</b>, <b>CoCl₂·6H₂O</b>.</li></ul></div>
<div class="widget" data-widget="salt-route"></div>` }
    ],
    cards: [
      ['acid + carbonate → ?', 'salt + water + carbon dioxide'],
      ['Define an alkali.', 'A soluble base.'],
      ['Colour of methyl orange in alkali?', 'Yellow.'],
      ['Thymolphthalein in acid and alkali?', 'Colourless in acid; blue in alkali.'],
      ['Ionic equation for neutralisation?', 'H⁺(aq) + OH⁻(aq) → H₂O(l)'],
      ['Define a weak acid.', 'An acid that is partially dissociated in aqueous solution.'],
      ['Two amphoteric oxides?', 'Al₂O₃ and ZnO.'],
      ['Which sulfates are insoluble?', 'Barium, calcium and lead sulfates.'],
      ['How are insoluble salts made?', 'Precipitation – mix two solutions, filter, wash, dry.']
    ]
  },
  /* ======================= 8 ======================= */
  {
    id: 8, title: 'The Periodic Table', icon: '🗂️', color: '#00b8d9',
    intro: 'Arrangement of elements, Group I, Group VII, transition elements and noble gases.',
    sections: [
      { n: '8.1', title: 'Arrangement of elements', html: `
<ul><li>Elements are arranged in order of increasing <b>proton number</b>, in <b>periods</b> (rows) and <b>groups</b> (columns).</li>
<li>Across a period, character changes from <b>metallic to non-metallic</b>.</li>
<li>Group number and ion charge: Group I → 1+, Group II → 2+, Group III → 3+, Group V → 3−, Group VI → 2−, Group VII → 1−.</li>
<li>Elements in the same group have similar chemical properties because they have the <b>same number of outer-shell electrons</b>.</li>
<li>An element's position can be used to predict its properties (e.g. reactivity, metal/non-metal, ion charge).</li></ul>
<p><button class="btn" onclick="openPT()">Open the interactive Periodic Table</button></p>
<div class="supp">${X}<p>Identify trends in groups from given data (e.g. melting points, densities, reactivity), and extend the trend to predict values for other elements.</p></div>` },
      { n: '8.2', title: 'Group I – the alkali metals', html: `
<p>Lithium, sodium and potassium are <b>relatively soft metals</b>. Down the group:</p>
<ul><li>melting point <b>decreases</b></li><li>density <b>increases</b> (general trend)</li><li>reactivity <b>increases</b> (outer electron lost more easily)</li></ul>
<p>With cold water: <span class="eq">2Na + 2H₂O → 2NaOH + H₂</span>. Lithium fizzes steadily; sodium melts into a ball and moves around; potassium reacts violently with a lilac flame. The solution formed is alkaline.</p>
<p>Use the trends to predict rubidium and caesium: even lower melting points, even more vigorous reactions.</p>` },
      { n: '8.3', title: 'Group VII – the halogens', html: `
<p>Chlorine, bromine and iodine are <b>diatomic non-metals</b> (Cl₂, Br₂, I₂). Down the group: density <b>increases</b>; reactivity <b>decreases</b>.</p>
<table class="data"><thead><tr><th>Halogen</th><th>Appearance at r.t.p.</th></tr></thead><tbody>
<tr><td>chlorine</td><td>pale yellow-green gas</td></tr><tr><td>bromine</td><td>red-brown liquid</td></tr><tr><td>iodine</td><td>grey-black solid</td></tr></tbody></table>
<h4>Displacement</h4>
<p>A <b>more reactive</b> halogen displaces a less reactive halide from solution: <span class="eq">Cl₂ + 2KBr → 2KCl + Br₂</span> (ionic: Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂). The solution turns orange/brown. Iodine cannot displace chloride or bromide.</p>
<div class="widget" data-widget="halogen"></div>` },
      { n: '8.4', title: 'Transition elements', html: `
<p>Transition elements are metals that have <b>high densities</b>, <b>high melting points</b>, form <b>coloured compounds</b>, and often act as <b>catalysts</b> (as elements and in compounds), e.g. iron in the Haber process, vanadium(V) oxide in the Contact process.</p>
<div class="supp">${X}<p>Transition elements have ions with <b>variable oxidation numbers</b>, e.g. <b>iron(II)</b> Fe²⁺ (green compounds) and <b>iron(III)</b> Fe³⁺ (yellow/brown compounds).</p></div>` },
      { n: '8.5', title: 'Noble gases', html: `
<p>Group VIII noble gases are <b>unreactive, monatomic</b> gases because they have a <b>full outer shell</b> of electrons, so they do not need to lose, gain or share electrons.</p>` }
    ],
    cards: [
      ['How are elements arranged in the Periodic Table?', 'In order of increasing proton number.'],
      ['Trend in melting point down Group I?', 'Decreases.'],
      ['Trend in reactivity down Group VII?', 'Decreases.'],
      ['Appearance of bromine at r.t.p.?', 'Red-brown liquid.'],
      ['Cl₂ + 2KI → ?', '2KCl + I₂ (solution turns brown).'],
      ['Four properties of transition elements?', 'High density, high melting point, coloured compounds, catalysts.'],
      ['Why are noble gases unreactive?', 'Full outer shell of electrons.'],
      ['Ion charge formed by Group VI elements?', '2−']
    ]
  },
  /* ======================= 9 ======================= */
  {
    id: 9, title: 'Metals', icon: '🔩', color: '#8395a7',
    intro: 'Properties and uses of metals, alloys, the reactivity series, corrosion and extraction.',
    sections: [
      { n: '9.1', title: 'Properties of metals', html: `
<table class="data"><thead><tr><th>Property</th><th>Metals</th><th>Non-metals</th></tr></thead><tbody>
<tr><td>thermal conductivity</td><td>good</td><td>poor</td></tr><tr><td>electrical conductivity</td><td>good</td><td>poor (except graphite)</td></tr>
<tr><td>malleability / ductility</td><td>malleable and ductile</td><td>brittle when solid</td></tr><tr><td>melting / boiling points</td><td>usually high</td><td>usually low</td></tr></tbody></table>
<h4>Chemical properties</h4>
<ul><li>metal + dilute acid → salt + hydrogen</li><li>reactive metal + cold water → metal hydroxide + hydrogen; metal + steam → metal oxide + hydrogen</li><li>metal + oxygen → metal oxide</li></ul>` },
      { n: '9.2', title: 'Uses of metals', html: `
<table class="data"><thead><tr><th>Metal</th><th>Use</th><th>Property</th></tr></thead><tbody>
<tr><td>aluminium</td><td>aircraft</td><td>low density</td></tr><tr><td>aluminium</td><td>overhead electrical cables</td><td>low density and good electrical conductivity</td></tr>
<tr><td>aluminium</td><td>food containers</td><td>resistance to corrosion</td></tr><tr><td>copper</td><td>electrical wiring</td><td>good electrical conductivity and ductility</td></tr></tbody></table>` },
      { n: '9.3', title: 'Alloys', html: `
<ul><li>An <b>alloy</b> is a mixture of a metal with other elements: <b>brass</b> = copper + zinc; <b>stainless steel</b> = iron + chromium, nickel and carbon.</li>
<li>Alloys can be <b>harder and stronger</b> than pure metals and are more useful. Stainless steel is used for <b>cutlery</b> because of its hardness and resistance to rusting.</li>
<li>In diagrams, an alloy shows a lattice of one type of atom with some atoms of a <b>different size</b> mixed in.</li></ul>
<div class="supp">${X}<p>The <b>different sized atoms</b> disrupt the regular layers, so the <b>layers can no longer slide</b> over each other easily → harder and stronger.</p></div>
<div class="widget" data-widget="alloy"></div>` },
      { n: '9.4', title: 'Reactivity series', html: `
<p><b>Most reactive → least reactive:</b> potassium, sodium, calcium, magnesium, aluminium, <i>carbon</i>, zinc, iron, <i>hydrogen</i>, copper, silver, gold.</p>
<div class="widget" data-widget="reactivity"></div>
<ul><li><b>Potassium, sodium, calcium</b> react with <b>cold water</b> → hydroxide + hydrogen (K most violently).</li>
<li><b>Magnesium</b> reacts with <b>steam</b>: Mg + H₂O → MgO + H₂ (only very slowly with cold water).</li>
<li>With <b>dilute HCl</b>: Mg (fast fizzing) > Zn > Fe (slow); <b>Cu, Ag, Au do not react</b> (below hydrogen).</li>
<li>Deduce reactivity order from experimental results (temperature rise, rate of bubbles, displacement).</li></ul>
<div class="supp">${X}
<ul><li>More reactive metals have a greater tendency to <b>form positive ions</b> (lose electrons).</li>
<li>A more reactive metal <b>displaces</b> a less reactive metal from its aqueous ions: Zn + Cu²⁺ → Zn²⁺ + Cu; Mg + Fe²⁺ → Mg²⁺ + Fe; Cu + 2Ag⁺ → Cu²⁺ + 2Ag.</li>
<li><b>Aluminium</b> appears unreactive because of a thin, protective <b>oxide layer</b> on its surface.</li></ul></div>` },
      { n: '9.5', title: 'Corrosion of metals', html: `
<ul><li>Iron and steel <b>rust</b> in the presence of <b>oxygen and water</b>, forming <b>hydrated iron(III) oxide</b>.</li>
<li><b>Barrier methods</b> – painting, greasing, coating with plastic – prevent rusting by <b>excluding oxygen or water</b>.</li></ul>
<div class="supp">${X}
<ul><li><b>Galvanising</b>: coating iron with <b>zinc</b>. It is a barrier method and also gives <b>sacrificial protection</b>: if scratched, the zinc still protects the iron.</li>
<li><b>Sacrificial protection</b>: a more reactive metal (Zn, Mg) is attached to iron. It is higher in the reactivity series, so it <b>loses electrons more readily</b> and is oxidised instead of the iron.</li></ul></div>
<div class="widget" data-widget="rust"></div>` },
      { n: '9.6', title: 'Extraction of metals', html: `
<ul><li>The more reactive a metal, the <b>harder</b> it is to extract from its ore. Metals below carbon can be extracted by <b>reduction with carbon</b>; metals above carbon need <b>electrolysis</b>.</li></ul>
<h4>Iron from hematite in the blast furnace</h4>
<ol><li><b>Carbon (coke) burns</b> in hot air → heat and carbon dioxide.</li><li><b>Carbon dioxide is reduced</b> by more coke → carbon monoxide.</li>
<li><b>Carbon monoxide reduces iron(III) oxide</b> → iron (molten, collects at the bottom).</li><li><b>Limestone (calcium carbonate) thermally decomposes</b> → calcium oxide + carbon dioxide.</li>
<li>Calcium oxide reacts with silica (sand) impurities → <b>slag</b> (calcium silicate), which floats on the iron.</li></ol>
<div class="supp">${X}
<p><span class="eq">C + O₂ → CO₂</span><br><span class="eq">C + CO₂ → 2CO</span><br><span class="eq">Fe₂O₃ + 3CO → 2Fe + 3CO₂</span><br><span class="eq">CaCO₃ → CaO + CO₂</span><br><span class="eq">CaO + SiO₂ → CaSiO₃</span></p></div>
<h4>Aluminium</h4>
<p>Main ore: <b>bauxite</b>. Aluminium is extracted by <b>electrolysis</b>.</p>
<div class="supp">${X}
<ul><li>Purified aluminium oxide is dissolved in molten <b>cryolite</b>, which <b>lowers the operating temperature</b> (saves energy) and improves conductivity.</li>
<li>Cathode: <span class="eq">Al³⁺ + 3e⁻ → Al</span> &nbsp; Anode: <span class="eq">2O²⁻ → O₂ + 4e⁻</span></li>
<li>The <b>carbon anodes</b> must be replaced regularly because the oxygen produced reacts with them to form <b>carbon dioxide</b> (C + O₂ → CO₂), so they burn away.</li></ul></div>
<div class="widget" data-widget="blast"></div>` }
    ],
    cards: [
      ['Why is aluminium used for aircraft?', 'Low density.'],
      ['Why is copper used for wiring?', 'Good electrical conductivity and ductility.'],
      ['What is brass?', 'An alloy of copper and zinc.'],
      ['Order of the reactivity series?', 'K, Na, Ca, Mg, Al, C, Zn, Fe, H, Cu, Ag, Au'],
      ['Conditions for rusting?', 'Oxygen and water.'],
      ['Explain sacrificial protection.', 'A more reactive metal loses electrons more readily and is oxidised instead of iron.'],
      ['Which substance reduces Fe₂O₃ in the blast furnace?', 'Carbon monoxide.'],
      ['Formula of slag?', 'CaSiO₃ (calcium silicate).'],
      ['Role of cryolite?', 'Lowers the operating temperature (dissolves Al₂O₃).'],
      ['Why does aluminium appear unreactive?', 'Protective oxide layer.']
    ]
  },
  /* ======================= 10 ======================= */
  {
    id: 10, title: 'Chemistry of the environment', icon: '🌍', color: '#10ac84',
    intro: 'Water, fertilisers, air quality and climate.',
    sections: [
      { n: '10.1', title: 'Water', html: `
<ul><li>Test for water: <b>anhydrous cobalt(II) chloride</b> turns <b>blue → pink</b>; <b>anhydrous copper(II) sulfate</b> turns <b>white → blue</b>.</li>
<li>Test for <b>purity</b>: pure water melts at exactly <b>0 °C</b> and boils at exactly <b>100 °C</b>.</li>
<li><b>Distilled water</b> is used in practical chemistry rather than tap water because it contains <b>fewer chemical impurities</b>.</li></ul>
<div class="two-col"><div><h4>Substances in natural water</h4><ul><li>dissolved oxygen</li><li>metal compounds</li><li>plastics</li><li>sewage</li><li>harmful microbes</li><li>nitrates from fertilisers</li><li>phosphates from fertilisers and detergents</li></ul></div>
<div><h4>Beneficial vs harmful</h4><ul><li>✅ dissolved oxygen for aquatic life; some metal compounds provide essential minerals</li><li>❌ some metal compounds are toxic</li><li>❌ some plastics harm aquatic life</li><li>❌ sewage contains harmful microbes that cause disease</li><li>❌ nitrates and phosphates lead to <b>deoxygenation</b> of water and damage aquatic life</li></ul></div></div>
<h4>Treatment of the domestic water supply</h4>
<ol><li><b>Sedimentation and filtration</b> – remove solids.</li><li><b>Carbon</b> – removes tastes and odours.</li><li><b>Chlorination</b> – kills microbes.</li></ol>
<div class="widget" data-widget="water-order"></div>` },
      { n: '10.2', title: 'Fertilisers', html: `
<ul><li><b>Ammonium salts</b> and <b>nitrates</b> are used as fertilisers (e.g. ammonium nitrate, NH₄NO₃).</li>
<li><b>NPK fertilisers</b> provide <b>nitrogen, phosphorus and potassium</b> for improved plant growth.</li></ul>` },
      { n: '10.3', title: 'Air quality and climate', html: `
<p>Clean, dry air: approximately <b>78% nitrogen</b>, <b>21% oxygen</b>, the remainder a mixture of <b>noble gases</b> and <b>carbon dioxide</b>.</p>
<div class="widget" data-widget="air"></div>
<table class="data"><thead><tr><th>Pollutant</th><th>Source</th><th>Adverse effect</th></tr></thead><tbody>
<tr><td>carbon dioxide</td><td>complete combustion of carbon-containing fuels</td><td>increased global warming → climate change</td></tr>
<tr><td>carbon monoxide</td><td>incomplete combustion of carbon-containing fuels</td><td>toxic gas</td></tr>
<tr><td>particulates</td><td>incomplete combustion of carbon-containing fuels</td><td>respiratory problems and cancer</td></tr>
<tr><td>methane</td><td>decomposition of vegetation; waste gases from digestion in animals</td><td>increased global warming → climate change</td></tr>
<tr><td>oxides of nitrogen</td><td>car engines</td><td>acid rain, photochemical smog, respiratory problems</td></tr>
<tr><td>sulfur dioxide</td><td>combustion of fossil fuels containing sulfur compounds</td><td>acid rain</td></tr></tbody></table>
<h4>Strategies</h4>
<ul><li><b>Climate change</b>: planting trees, reducing livestock farming, decreasing use of fossil fuels, increasing use of hydrogen and renewable energy (wind, solar).</li>
<li><b>Acid rain</b>: catalytic converters in vehicles, low-sulfur fuels, <b>flue gas desulfurisation</b> with calcium oxide.</li></ul>
<h4>Photosynthesis</h4>
<p>Carbon dioxide and water react to produce glucose and oxygen, in the presence of <b>chlorophyll</b>, using energy from <b>light</b>.<br><span class="eq">carbon dioxide + water → glucose + oxygen</span></p>
<div class="supp">${X}
<ul><li><b>Greenhouse effect</b>: the Sun's energy warms the Earth, and the Earth's surface emits thermal (infrared) energy. CO₂ and CH₄ <b>absorb</b> this thermal energy and <b>emit</b> it in all directions, <b>reflecting</b> some of it back towards the Earth. This <b>reduces thermal energy loss to space</b>, so the Earth warms up.</li>
<li><b>Oxides of nitrogen</b> form in car engines because the high temperature makes nitrogen and oxygen from the air react. A <b>catalytic converter</b> removes them: <span class="eq">2CO + 2NO → 2CO₂ + N₂</span></li>
<li>Photosynthesis: <span class="eq">6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂</span></li></ul></div>` }
    ],
    cards: [
      ['Chemical tests for water?', 'Anhydrous CoCl₂ blue → pink; anhydrous CuSO₄ white → blue.'],
      ['Physical test for pure water?', 'Melts at 0 °C, boils at 100 °C.'],
      ['Three stages of water treatment?', 'Sedimentation and filtration; carbon; chlorination.'],
      ['What does NPK stand for?', 'Nitrogen, phosphorus, potassium.'],
      ['Composition of clean, dry air?', '78% N₂, 21% O₂, rest noble gases and CO₂.'],
      ['Source of carbon monoxide?', 'Incomplete combustion of carbon-containing fuels.'],
      ['Effect of sulfur dioxide?', 'Acid rain.'],
      ['Catalytic converter equation?', '2CO + 2NO → 2CO₂ + N₂'],
      ['Symbol equation for photosynthesis?', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂']
    ]
  },
  /* ======================= 11 ======================= */
  {
    id: 11, title: 'Organic chemistry', icon: '🧬', color: '#5f27cd',
    intro: 'Homologous series, fuels, alkanes, alkenes, alcohols, carboxylic acids and polymers.',
    sections: [
      { n: '11.1', title: 'Formulae, functional groups and terminology', html: `
<ul><li><b>Displayed formula</b>: shows all atoms and all bonds.</li>
<li><b>Functional group</b>: an atom or group of atoms that determines the chemical properties of a homologous series.</li>
<li><b>Homologous series</b>: a family of similar compounds with similar chemical properties due to the same functional group.</li>
<li><b>Saturated</b>: all carbon-carbon bonds are single. <b>Unsaturated</b>: one or more carbon-carbon bonds are not single.</li></ul>
<table class="data"><thead><tr><th>Series</th><th>General formula</th><th>Functional group</th></tr></thead><tbody>
<tr><td>alkanes</td><td>CₙH₂ₙ₊₂</td><td>C–C single bonds only</td></tr><tr><td>alkenes</td><td>CₙH₂ₙ</td><td>C=C</td></tr>
<tr><td>alcohols</td><td>CₙH₂ₙ₊₁OH</td><td>–OH</td></tr><tr><td>carboxylic acids</td><td>CₙH₂ₙ₊₁COOH</td><td>–COOH</td></tr></tbody></table>
<div class="supp">${X}
<ul><li><b>Structural formula</b>: an unambiguous description of the way atoms are arranged, e.g. CH₂=CH₂, CH₃CH₂OH, CH₃COOCH₃.</li>
<li><b>Structural isomers</b>: same molecular formula, different structural formulae. e.g. C₄H₁₀: CH₃CH₂CH₂CH₃ and CH₃CH(CH₃)CH₃; C₄H₈: CH₃CH₂CH=CH₂ and CH₃CH=CHCH₃.</li>
<li>Homologous series characteristics: same functional group; same general formula; consecutive members differ by <b>–CH₂–</b>; a <b>trend in physical properties</b> (e.g. boiling point rises with chain length); <b>similar chemical properties</b>.</li></ul></div>` },
      { n: '11.2', title: 'Naming organic compounds', html: `
<p>Prefix gives the number of carbons: <b>meth</b>- 1, <b>eth</b>- 2, <b>prop</b>- 3, <b>but</b>- 4. Ending gives the type: <b>-ane</b> alkane, <b>-ene</b> alkene, <b>-ol</b> alcohol, <b>-oic acid</b> carboxylic acid.</p>
<p>Core: name and draw methane, ethane, ethene, ethanol, ethanoic acid and the products of the reactions in 11.4–11.7.</p>
<div class="widget" data-widget="organic"></div>
<div class="supp">${X}
<ul><li>Unbranched alkanes, alkenes (incl. <b>but-1-ene</b>, <b>but-2-ene</b>), alcohols (incl. <b>propan-1-ol, propan-2-ol, butan-1-ol, butan-2-ol</b>) and carboxylic acids up to C₄.</li>
<li><b>Esters</b>: named <i>alkyl</i> (from the alcohol) + <i>-anoate</i> (from the acid). e.g. ethanol + ethanoic acid → <b>ethyl ethanoate</b>, CH₃COOCH₂CH₃; methanol + propanoic acid → methyl propanoate.</li></ul>
<div class="widget" data-widget="ester"></div></div>` },
      { n: '11.3', title: 'Fuels', html: `
<ul><li>Fossil fuels: <b>coal, natural gas, petroleum</b>. <b>Methane</b> is the main constituent of natural gas.</li>
<li><b>Hydrocarbons</b> contain hydrogen and carbon only. Petroleum is a <b>mixture of hydrocarbons</b>, separated by <b>fractional distillation</b>.</li>
<li>From bottom to top of the column: chain length <b>decreases</b>, volatility <b>increases</b>, boiling point <b>decreases</b>, viscosity <b>decreases</b>.</li></ul>
<table class="data"><thead><tr><th>Fraction (top → bottom)</th><th>Use</th></tr></thead><tbody>
<tr><td>refinery gas</td><td>gas used in heating and cooking</td></tr><tr><td>gasoline / petrol</td><td>fuel used in cars</td></tr>
<tr><td>naphtha</td><td>chemical feedstock</td></tr><tr><td>kerosene / paraffin</td><td>jet fuel</td></tr>
<tr><td>diesel oil / gas oil</td><td>fuel used in diesel engines</td></tr><tr><td>fuel oil</td><td>fuel used in ships and home heating systems</td></tr>
<tr><td>lubricating oil</td><td>lubricants, waxes and polishes</td></tr><tr><td>bitumen</td><td>making roads</td></tr></tbody></table>
<div class="widget" data-widget="fractions"></div>` },
      { n: '11.4', title: 'Alkanes', html: `
<ul><li>Alkanes have <b>single covalent bonds</b> only and are <b>saturated</b> hydrocarbons.</li>
<li>Generally <b>unreactive</b>, except for <b>combustion</b> (CH₄ + 2O₂ → CO₂ + 2H₂O) and <b>substitution by chlorine</b>.</li></ul>
<div class="supp">${X}
<ul><li><b>Substitution reaction</b>: one atom or group of atoms is replaced by another.</li>
<li>Alkanes + chlorine is a <b>photochemical</b> reaction: <b>ultraviolet light</b> provides the activation energy. <span class="eq">CH₄ + Cl₂ → CH₃Cl + HCl</span>; C₂H₆ + Cl₂ → C₂H₅Cl + HCl (monosubstitution).</li></ul></div>` },
      { n: '11.5', title: 'Alkenes', html: `
<ul><li>Alkenes contain a <b>C=C double bond</b> and are <b>unsaturated</b>.</li>
<li><b>Cracking</b>: large alkanes → smaller alkanes + alkenes (and hydrogen), using a <b>high temperature and a catalyst</b>. e.g. C₁₀H₂₂ → C₈H₁₈ + C₂H₄.</li>
<li>Reasons: demand for smaller molecules (e.g. petrol) exceeds supply; produces alkenes for making polymers and other chemicals; produces hydrogen.</li>
<li><b>Test</b>: aqueous bromine changes from <b>orange to colourless</b> with alkenes; stays orange with alkanes.</li></ul>
<div class="supp">${X}
<ul><li>In an <b>addition reaction</b> only one product is formed.</li>
<li>+ bromine: CH₂=CH₂ + Br₂ → CH₂BrCH₂Br</li>
<li>+ hydrogen (<b>nickel catalyst</b>): CH₂=CH₂ + H₂ → CH₃CH₃</li>
<li>+ steam (<b>acid catalyst</b>): CH₂=CH₂ + H₂O → CH₃CH₂OH</li></ul></div>` },
      { n: '11.6', title: 'Alcohols', html: `
<table class="data"><thead><tr><th></th><th>Fermentation</th><th>Catalytic addition of steam to ethene</th></tr></thead><tbody>
<tr><th>Conditions</th><td>aqueous glucose, <b>25–35 °C</b>, <b>yeast</b>, absence of oxygen</td><td><b>300 °C</b>, <b>6000 kPa / 60 atm</b>, <b>acid catalyst</b></td></tr>
<tr><th>Equation</th><td>C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂</td><td>C₂H₄ + H₂O → C₂H₅OH</td></tr></tbody></table>
<ul><li>Combustion: <span class="eq">C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O</span></li><li>Uses of ethanol: <b>solvent</b> and <b>fuel</b>.</li></ul>
<div class="supp">${X}
<table class="data"><thead><tr><th></th><th>Fermentation</th><th>From ethene</th></tr></thead><tbody>
<tr><th>Advantages</th><td>renewable raw material; low temperature, less energy</td><td>fast, continuous; high yield; pure product</td></tr>
<tr><th>Disadvantages</th><td>slow; batch process; impure (needs distillation); low yield</td><td>non-renewable (ethene from petroleum); high energy cost</td></tr></tbody></table></div>` },
      { n: '11.7', title: 'Carboxylic acids', html: `
<p>Ethanoic acid (a weak acid) reacts with:</p>
<ul><li><b>metals</b>: 2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂ (magnesium ethanoate)</li>
<li><b>bases</b>: CH₃COOH + NaOH → CH₃COONa + H₂O (sodium ethanoate)</li>
<li><b>carbonates</b>: 2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂</li></ul>
<div class="supp">${X}
<ul><li>Ethanoic acid is formed by <b>oxidation of ethanol</b>: with <b>acidified aqueous potassium manganate(VII)</b>, or by <b>bacterial oxidation</b> during vinegar production.</li>
<li>Carboxylic acid + alcohol ⇌ <b>ester</b> + water, with an <b>acid catalyst</b> (concentrated sulfuric acid), e.g. CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.</li></ul></div>` },
      { n: '11.8', title: 'Polymers', html: `
<ul><li><b>Polymers</b> are large molecules built up from many smaller molecules called <b>monomers</b>.</li>
<li><b>Addition polymerisation</b>: ethene → poly(ethene). n CH₂=CH₂ → –(CH₂–CH₂)ₙ–</li>
<li><b>Plastics</b> are made from polymers. They are non-biodegradable, so disposal is a problem:</li>
<li>Environmental challenges: <b>landfill sites</b> fill up; <b>accumulation in oceans</b> harms marine life; <b>burning</b> forms toxic gases.</li></ul>
<div class="widget" data-widget="polymer"></div>
<div class="supp">${X}
<ul><li>Identify <b>repeat units</b> and <b>linkages</b>. Deduce the repeat unit of an addition polymer from the alkene (and vice versa): replace C=C by C–C and extend bonds out of brackets.</li>
<li><b>Condensation polymerisation</b>: monomers with two functional groups join and a <b>small molecule (water)</b> is also formed.
<ul><li><b>Polyamides</b> (e.g. <b>nylon</b>): dicarboxylic acid + diamine → amide linkage –CO–NH–.</li>
<li><b>Polyesters</b> (e.g. <b>PET</b>): dicarboxylic acid + diol → ester linkage –CO–O–.</li></ul></li>
<li>Addition vs condensation: addition gives one product only and uses C=C monomers; condensation gives the polymer plus a small molecule, and the monomers have two functional groups.</li>
<li><b>PET</b> can be converted back into monomers and re-polymerised (recycling).</li>
<li>Structures to learn to draw (boxes represent the carbon chains):</li></ul>
<div class="two-col"><div><b>Nylon (polyamide)</b><pre class="art">    O         O       H          H
    ‖         ‖       |          |
–[–C–[ ▭ ]–C–N–[ ▭ ]–N–]–ₙ
        amide linkage: –CO–NH–</pre></div>
<div><b>PET (polyester)</b><pre class="art">    O         O
    ‖         ‖
–[–C–[ ▭ ]–C–O–[ ▭ ]–O–]–ₙ
        ester linkage: –CO–O–</pre></div></div>
<ul>
<li><b>Proteins</b> are natural polyamides formed from <b>amino acid</b> monomers, H₂N–CHR–COOH, where R is a side chain. Proteins contain the amide linkage –CO–NH–.</li></ul>
<div class="two-col"><div><b>Amino acid (monomer)</b><pre class="art">    H   R   O
     \  |   ‖
      N–C–C
     /  |   \
    H   H    O–H</pre></div>
<div><b>Protein chain (polyamide)</b><pre class="art">   H   O   H   O   H   O
   |   ‖   |   ‖   |   ‖
–N–[▭]–C–N–[▭]–C–N–[▭]–C–
       (▭ = –CHR–, different R groups)</pre></div></div></div>` }
    ],
    cards: [
      ['General formula of alkenes?', 'CₙH₂ₙ'],
      ['Define homologous series.', 'A family of similar compounds with similar chemical properties due to the same functional group.'],
      ['Define structural isomers.', 'Same molecular formula, different structural formulae.'],
      ['Test for an alkene?', 'Aqueous bromine: orange → colourless.'],
      ['Conditions for cracking?', 'High temperature and a catalyst.'],
      ['Conditions for fermentation?', '25–35 °C, yeast, absence of oxygen.'],
      ['Conditions to make ethanol from ethene?', '300 °C, 60 atm, acid catalyst.'],
      ['Which fraction is used for jet fuel?', 'Kerosene/paraffin.'],
      ['Ester from ethanol + ethanoic acid?', 'Ethyl ethanoate.'],
      ['Linkage in nylon?', 'Amide, –CO–NH–'],
      ['Small molecule formed in condensation polymerisation?', 'Water.']
    ]
  },
  /* ======================= 12 ======================= */
  {
    id: 12, title: 'Experimental techniques and chemical analysis', icon: '🔬', color: '#ee5253',
    intro: 'Apparatus, titrations, chromatography, separation and tests for ions and gases.',
    sections: [
      { n: '12.1', title: 'Experimental design', html: `
<table class="data"><thead><tr><th>Measure</th><th>Apparatus</th></tr></thead><tbody>
<tr><td>time</td><td>stop-watch</td></tr><tr><td>temperature</td><td>thermometer</td></tr><tr><td>mass</td><td>balance</td></tr>
<tr><td>volume of liquid</td><td>burette (variable, accurate), volumetric pipette (fixed, very accurate, e.g. 25.0 cm³), measuring cylinder (less accurate)</td></tr>
<tr><td>volume of gas</td><td>gas syringe</td></tr></tbody></table>
<ul><li><b>Solvent</b>: substance that dissolves a solute. <b>Solute</b>: substance dissolved in a solvent. <b>Solution</b>: mixture of one or more solutes dissolved in a solvent.</li>
<li><b>Saturated solution</b>: contains the maximum concentration of a solute dissolved in the solvent at a specified temperature.</li>
<li><b>Residue</b>: substance that remains after evaporation, distillation, filtration or a similar process. <b>Filtrate</b>: liquid or solution that has passed through a filter.</li>
<li>Be ready to suggest advantages and disadvantages of methods and apparatus (accuracy, safety, speed).</li></ul>` },
      { n: '12.2', title: 'Acid-base titrations', html: `
<ol><li>Use a <b>volumetric pipette</b> to transfer a fixed volume (e.g. 25.0 cm³) of alkali into a conical flask.</li>
<li>Add a few drops of a <b>suitable indicator</b> (e.g. methyl orange or thymolphthalein).</li>
<li>Fill a <b>burette</b> with acid; record the initial reading.</li>
<li>Add acid, swirling, then drop by drop near the end, until the indicator <b>just changes colour</b> – this is the <b>end-point</b>.</li>
<li>Record the final reading; repeat until results are <b>concordant</b> (within 0.10 cm³).</li></ol>
<div class="widget" data-widget="titration"></div>` },
      { n: '12.3', title: 'Chromatography', html: `
<ul><li><b>Paper chromatography</b> separates mixtures of soluble coloured substances: spot the sample on a <b>pencil</b> baseline, dip in a suitable <b>solvent</b> below the baseline, and let the solvent rise.</li>
<li>Interpretation: a <b>pure</b> substance gives <b>one spot</b>; an impure substance gives more than one. An unknown is identified by comparing spots with known substances (same height).</li></ul>
<div class="supp">${X}
<ul><li><b>Colourless substances</b>: after running, spray with a <b>locating agent</b> to make spots visible.</li>
<li><span class="eq">Rf = distance travelled by substance ÷ distance travelled by solvent</span> (always between 0 and 1).</li></ul></div>
<div class="widget" data-widget="chroma"></div>` },
      { n: '12.4', title: 'Separation and purification', html: `
<table class="data"><thead><tr><th>Method</th><th>Use to separate…</th></tr></thead><tbody>
<tr><td>suitable solvent (dissolving)</td><td>a soluble substance from an insoluble one</td></tr>
<tr><td>filtration</td><td>an insoluble solid from a liquid (residue + filtrate)</td></tr>
<tr><td>crystallisation</td><td>a soluble solid from its solution: heat to the crystallisation point, cool, filter</td></tr>
<tr><td>simple distillation</td><td>a solvent from a solution (e.g. water from salt water)</td></tr>
<tr><td>fractional distillation</td><td>miscible liquids with different boiling points (e.g. ethanol and water; petroleum)</td></tr></tbody></table>
<p>Pure substances have a <b>sharp</b>, fixed melting and boiling point. Impurities <b>lower the melting point</b> (and broaden the range) and <b>raise the boiling point</b>.</p>
<div class="widget" data-widget="separation"></div>` },
      { n: '12.5', title: 'Identification of ions and gases', html: `
<h4>Anions</h4>
<table class="data"><thead><tr><th>Ion</th><th>Test</th><th>Positive result</th></tr></thead><tbody>
<tr><td>carbonate, CO₃²⁻</td><td>add dilute acid; test gas with limewater</td><td>effervescence; CO₂ turns limewater milky</td></tr>
<tr><td>chloride, Cl⁻</td><td rowspan="3">acidify with dilute nitric acid, add aqueous silver nitrate</td><td>white ppt</td></tr>
<tr><td>bromide, Br⁻</td><td>cream ppt</td></tr><tr><td>iodide, I⁻</td><td>yellow ppt</td></tr>
<tr><td>nitrate, NO₃⁻</td><td>add aqueous sodium hydroxide and aluminium foil, warm</td><td>ammonia produced – turns damp red litmus blue</td></tr>
<tr><td>sulfate, SO₄²⁻</td><td>acidify with dilute nitric acid, add aqueous barium nitrate</td><td>white ppt</td></tr>
<tr><td>sulfite, SO₃²⁻</td><td>add acidified aqueous potassium manganate(VII)</td><td>purple → colourless</td></tr></tbody></table>
<h4>Cations (aqueous sodium hydroxide and aqueous ammonia)</h4>
<table class="data"><thead><tr><th>Ion</th><th>NaOH(aq)</th><th>NH₃(aq)</th></tr></thead><tbody>
<tr><td>aluminium, Al³⁺</td><td>white ppt, soluble in excess (colourless solution)</td><td>white ppt, insoluble in excess</td></tr>
<tr><td>ammonium, NH₄⁺</td><td>ammonia produced on warming</td><td>–</td></tr>
<tr><td>calcium, Ca²⁺</td><td>white ppt, insoluble in excess</td><td>no ppt or very slight white ppt</td></tr>
<tr><td>chromium(III), Cr³⁺</td><td>green ppt, soluble in excess</td><td>green ppt, insoluble in excess</td></tr>
<tr><td>copper(II), Cu²⁺</td><td>light blue ppt, insoluble in excess</td><td>light blue ppt, soluble in excess → dark blue solution</td></tr>
<tr><td>iron(II), Fe²⁺</td><td>green ppt, insoluble in excess</td><td>green ppt, insoluble in excess</td></tr>
<tr><td>iron(III), Fe³⁺</td><td>red-brown ppt, insoluble in excess</td><td>red-brown ppt, insoluble in excess</td></tr>
<tr><td>zinc, Zn²⁺</td><td>white ppt, soluble in excess (colourless solution)</td><td>white ppt, soluble in excess (colourless solution)</td></tr></tbody></table>
<div class="two-col"><div><h4>Gases</h4><table class="data"><tbody>
<tr><td>ammonia</td><td>turns damp red litmus paper blue</td></tr><tr><td>carbon dioxide</td><td>turns limewater milky</td></tr>
<tr><td>chlorine</td><td>bleaches damp litmus paper</td></tr><tr><td>hydrogen</td><td>‘pops’ with a lighted splint</td></tr>
<tr><td>oxygen</td><td>relights a glowing splint</td></tr><tr><td>sulfur dioxide</td><td>turns acidified aqueous potassium manganate(VII) from purple to colourless</td></tr></tbody></table></div>
<div><h4>Flame tests</h4><table class="data"><tbody>
<tr><td>lithium, Li⁺</td><td>red</td></tr><tr><td>sodium, Na⁺</td><td>yellow</td></tr><tr><td>potassium, K⁺</td><td>lilac</td></tr>
<tr><td>calcium, Ca²⁺</td><td>orange-red</td></tr><tr><td>barium, Ba²⁺</td><td>light green</td></tr><tr><td>copper(II), Cu²⁺</td><td>blue-green</td></tr></tbody></table></div></div>
<div class="widget" data-widget="qual-lab"></div>
<div class="widget" data-widget="flame"></div>` }
    ],
    cards: [
      ['Apparatus to measure a gas volume?', 'Gas syringe.'],
      ['Define a saturated solution.', 'Contains the maximum concentration of solute dissolved at a specified temperature.'],
      ['Define filtrate.', 'Liquid or solution that has passed through a filter.'],
      ['Why draw the chromatography baseline in pencil?', 'Pencil does not dissolve in the solvent / will not run.'],
      ['Rf formula?', 'distance travelled by substance ÷ distance travelled by solvent'],
      ['Test for sulfate ions?', 'Acidify with dilute HNO₃, add Ba(NO₃)₂(aq) → white ppt.'],
      ['Cu²⁺ with excess NH₃(aq)?', 'Light blue ppt dissolves → dark blue solution.'],
      ['Fe³⁺ with NaOH(aq)?', 'Red-brown ppt.'],
      ['Flame colour of potassium?', 'Lilac.'],
      ['Test for chlorine?', 'Bleaches damp litmus paper.'],
      ['Test for nitrate ions?', 'NaOH(aq) + aluminium foil, warm → ammonia (damp red litmus turns blue).']
    ]
  });
})();
