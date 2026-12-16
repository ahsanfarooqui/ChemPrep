/* Theory content, topics 1–6. Section numbers follow the Cambridge IGCSE Chemistry 0620
   syllabus (2026–2028). Blocks marked .supp are Supplement (Extended) content. */
window.TOPICS = window.TOPICS || [];
(function () {
  const X = '<span class="tag-s" title="Supplement – Extended candidates only">Extended</span>';
  window.SUPP_TAG = X;

  window.TOPICS.push(
  /* ======================= 1 ======================= */
  {
    id: 1, title: 'States of matter', icon: '🧊', color: '#4f8cff',
    intro: 'Solids, liquids and gases, the kinetic particle theory, and diffusion.',
    sections: [
      { n: '1.1', title: 'Solids, liquids and gases', html: `
<table class="data"><thead><tr><th></th><th>Solid</th><th>Liquid</th><th>Gas</th></tr></thead><tbody>
<tr><th>Shape</th><td>fixed</td><td>takes shape of container</td><td>fills container</td></tr>
<tr><th>Volume</th><td>fixed</td><td>fixed</td><td>not fixed – can be compressed</td></tr>
<tr><th>Particle separation</th><td>very close, touching</td><td>close, touching</td><td>far apart</td></tr>
<tr><th>Arrangement</th><td>regular (lattice)</td><td>random</td><td>random</td></tr>
<tr><th>Motion</th><td>vibrate about fixed positions</td><td>move around each other (slide)</td><td>move quickly in all directions</td></tr>
</tbody></table>
<div class="widget" data-widget="particles"></div>
<h4>Changes of state</h4>
<ul>
<li><b>Melting</b>: solid → liquid (at the melting point). <b>Freezing</b>: liquid → solid (at the same temperature).</li>
<li><b>Boiling</b>: liquid → gas throughout the liquid, at the boiling point. <b>Evaporation</b>: liquid → gas from the surface only, at any temperature below the boiling point.</li>
<li><b>Condensing</b>: gas → liquid.</li>
</ul>
<h4>Effect of temperature and pressure on gas volume</h4>
<ul><li>Increasing <b>temperature</b> (at constant pressure) → volume <b>increases</b>.</li>
<li>Increasing <b>pressure</b> (at constant temperature) → volume <b>decreases</b>.</li></ul>
<div class="supp">${X}
<p><b>Kinetic particle theory explanations</b></p>
<ul>
<li>On heating, particles gain kinetic energy. When melting/boiling, the energy is used to <b>overcome the forces of attraction</b> between particles, so the temperature stays <b>constant</b> during a change of state.</li>
<li><b>Heating curve</b>: sloping sections = temperature of one state rising; flat sections = melting (lower) and boiling (higher). <b>Cooling curve</b>: flat sections = condensing and freezing, where energy is released as attractions form.</li>
<li>Higher temperature → particles move faster and hit the walls harder and more often → at constant pressure the gas must expand.</li>
<li>Higher pressure → particles pushed closer together → smaller volume.</li>
</ul></div>
<div class="widget" data-widget="heating-curve"></div>` },
      { n: '1.2', title: 'Diffusion', html: `
<p><b>Diffusion</b> is the net movement of particles from a region of higher concentration to a region of lower concentration, caused by the <b>random movement</b> of particles. It happens in gases and liquids (including aqueous ions), not in solids.</p>
<p>Classic experiment: cotton wool soaked in concentrated ammonia at one end of a tube and hydrochloric acid at the other. A white ring of ammonium chloride forms <b>closer to the HCl end</b>.</p>
<div class="supp">${X}
<p>The <b>lower the relative molecular mass</b>, the <b>faster</b> a gas diffuses (lighter particles move faster at the same temperature).</p>
<p>NH₃ (Mr 17) diffuses faster than HCl (Mr 36.5), which is why the ring forms nearer the HCl end.</p></div>
<div class="widget" data-widget="diffusion"></div>` }
    ],
    cards: [
      ['Arrangement and motion of particles in a liquid?', 'Close together, random arrangement, moving around each other.'],
      ['Difference between boiling and evaporation?', 'Boiling occurs throughout the liquid at the boiling point; evaporation only at the surface, below the boiling point.'],
      ['Why is temperature constant during melting?', 'Energy is used to overcome forces of attraction between particles, not to increase kinetic energy.'],
      ['Effect of increasing temperature on gas volume (constant pressure)?', 'Volume increases – particles move faster and collide harder/more often.'],
      ['Define diffusion.', 'Net movement of particles from higher to lower concentration due to random motion.'],
      ['Which diffuses faster, NH₃ or HCl? Why?', 'NH₃ – lower Mr (17 vs 36.5).']
    ]
  },
  /* ======================= 2 ======================= */
  {
    id: 2, title: 'Atoms, elements and compounds', icon: '⚛️', color: '#9b6bff',
    intro: 'Atomic structure, isotopes, ionic, covalent and metallic bonding, giant structures.',
    sections: [
      { n: '2.1', title: 'Elements, compounds and mixtures', html: `
<ul><li><b>Element</b>: a substance made of only one type of atom; cannot be broken down chemically.</li>
<li><b>Compound</b>: two or more elements <b>chemically combined</b> in a fixed ratio; properties differ from its elements.</li>
<li><b>Mixture</b>: two or more substances <b>not chemically combined</b>; can be separated by physical methods; no fixed composition.</li></ul>
<div class="widget" data-widget="classify"></div>` },
      { n: '2.2', title: 'Atomic structure and the Periodic Table', html: `
<p>An atom has a central <b>nucleus</b> containing <b>protons</b> and <b>neutrons</b>, surrounded by <b>electrons</b> in <b>shells</b>.</p>
<table class="data"><thead><tr><th>Particle</th><th>Relative charge</th><th>Relative mass</th></tr></thead><tbody>
<tr><td>proton</td><td>+1</td><td>1</td></tr><tr><td>neutron</td><td>0</td><td>1</td></tr><tr><td>electron</td><td>−1</td><td>1/1836 (negligible)</td></tr></tbody></table>
<ul><li><b>Proton number / atomic number (Z)</b> = number of protons in the nucleus.</li>
<li><b>Mass number / nucleon number (A)</b> = total number of protons + neutrons.</li>
<li>Neutrons = A − Z. In a neutral atom, electrons = protons.</li></ul>
<p><b>Electronic configuration</b> (Z = 1–20): shells fill 2, 8, 8, 2. e.g. Al (13) = 2,8,3; Ca (20) = 2,8,8,2; Cl⁻ = 2,8,8.</p>
<ul><li>Group VIII noble gases have a <b>full outer shell</b>.</li>
<li>Number of outer-shell electrons = <b>group number</b> (Groups I–VII).</li>
<li>Number of occupied shells = <b>period number</b>.</li></ul>
<div class="widget" data-widget="bohr"></div>` },
      { n: '2.3', title: 'Isotopes', html: `
<p><b>Isotopes</b> are different atoms of the same element that have the same number of protons but different numbers of neutrons.</p>
<p>Nuclide notation: <span class="nuc"><sup>12</sup><sub>6</sub></span>C – top number = mass number, bottom = proton number. For the ion <span class="nuc"><sup>35</sup><sub>17</sub></span>Cl⁻: 17 p, 18 n, 18 e.</p>
<div class="supp">${X}
<ul><li>Isotopes of the same element have the <b>same chemical properties</b> because they have the same number of electrons and therefore the same electronic configuration.</li>
<li><b>Relative atomic mass</b> = Σ(isotope mass × % abundance) ÷ 100.<br>e.g. chlorine: (35 × 75 + 37 × 25) ÷ 100 = 35.5</li></ul></div>
<div class="widget" data-widget="isotope-calc"></div>` },
      { n: '2.4', title: 'Ions and ionic bonds', html: `
<ul><li>Metals lose electrons → <b>positive ions (cations)</b>. Non-metals gain electrons → <b>negative ions (anions)</b>.</li>
<li>An <b>ionic bond</b> is a strong <b>electrostatic attraction between oppositely charged ions</b>.</li>
<li>e.g. Na (2,8,1) gives 1 electron to Cl (2,8,7) → Na⁺ (2,8) and Cl⁻ (2,8,8). Dot-and-cross diagrams show the electron transfer, with square brackets and charges on the ions.</li>
<li>Properties: <b>high melting and boiling points</b>; <b>conduct when molten or aqueous</b>, not when solid.</li></ul>
<div class="supp">${X}
<ul><li><b>Giant lattice</b>: a regular arrangement of alternating positive and negative ions.</li>
<li>Ionic bonding between other metals and non-metals, e.g. MgO (Mg²⁺ and O²⁻: 2 electrons transferred), CaCl₂ (one Ca gives one electron to each of two Cl).</li>
<li><b>Explanation</b>: high m.p./b.p. because many strong electrostatic attractions between ions need lots of energy to overcome. Conduct when molten/aqueous because the <b>ions are free to move</b>; in the solid the ions are held in fixed positions.</li></ul></div>
<div class="widget" data-widget="ionic"></div>` },
      { n: '2.5', title: 'Simple molecules and covalent bonds', html: `
<p>A <b>covalent bond</b> is formed when a <b>pair of electrons is shared</b> between two atoms, leading to noble gas electronic configurations.</p>
<table class="data"><thead><tr><th>Molecule</th><th>Bonds</th></tr></thead><tbody>
<tr><td>H₂</td><td>H–H (1 single)</td></tr><tr><td>Cl₂</td><td>Cl–Cl (1 single, 3 lone pairs on each Cl)</td></tr>
<tr><td>H₂O</td><td>2 O–H (2 lone pairs on O)</td></tr><tr><td>CH₄</td><td>4 C–H</td></tr>
<tr><td>NH₃</td><td>3 N–H (1 lone pair on N)</td></tr><tr><td>HCl</td><td>1 H–Cl</td></tr></tbody></table>
<p>Simple molecular substances have <b>low melting and boiling points</b> and <b>poor electrical conductivity</b>.</p>
<div class="supp">${X}
<table class="data"><tbody>
<tr><td>CH₃OH</td><td>3 C–H, 1 C–O, 1 O–H</td></tr><tr><td>C₂H₄</td><td>C=C double bond + 4 C–H</td></tr>
<tr><td>O₂</td><td>O=O double bond</td></tr><tr><td>CO₂</td><td>O=C=O, two double bonds</td></tr><tr><td>N₂</td><td>N≡N triple bond</td></tr></tbody></table>
<ul><li>Low m.p./b.p. because only <b>weak intermolecular forces</b> need to be overcome (the covalent bonds are not broken).</li>
<li>Poor conductivity because there are <b>no ions or delocalised electrons</b> free to move.</li></ul></div>
<div class="widget" data-widget="covalent"></div>` },
      { n: '2.6', title: 'Giant covalent structures', html: `
<div class="two-col"><div><h4>Diamond</h4><ul><li>Each C bonded to <b>4</b> others (tetrahedral).</li><li>Very hard, very high m.p., does not conduct.</li><li>Use: <b>cutting tools</b>.</li></ul></div>
<div><h4>Graphite</h4><ul><li>Each C bonded to <b>3</b> others in hexagonal <b>layers</b>, weak forces between layers.</li><li>One <b>delocalised electron</b> per C → conducts electricity.</li><li>Layers slide → soft, slippery.</li><li>Uses: <b>lubricant</b>, <b>electrodes</b>.</li></ul></div></div>
<div class="supp">${X}
<ul><li><b>Silicon(IV) oxide, SiO₂</b>: giant covalent; each Si bonded to 4 O, each O bonded to 2 Si.</li>
<li>Like diamond: <b>hard, very high melting point, does not conduct</b> – because many strong covalent bonds must be broken and there are no mobile charged particles.</li></ul></div>` },
      { n: '2.7', title: 'Metallic bonding', html: `<div class="supp">${X}
<ul><li><b>Metallic bonding</b>: the electrostatic attraction between <b>positive ions</b> in a giant metallic lattice and a <b>‘sea’ of delocalised electrons</b>.</li>
<li><b>Good electrical conductivity</b>: delocalised electrons are free to move through the structure.</li>
<li><b>Malleable and ductile</b>: layers of positive ions can slide over each other without breaking the metallic bonds.</li></ul></div>` }
    ],
    cards: [
      ['Relative mass and charge of a neutron?', 'Mass 1, charge 0.'],
      ['Define isotopes.', 'Atoms of the same element with the same number of protons but different numbers of neutrons.'],
      ['Electronic configuration of K⁺?', '2,8,8'],
      ['Define an ionic bond.', 'Strong electrostatic attraction between oppositely charged ions.'],
      ['Why does solid NaCl not conduct?', 'Ions are held in fixed positions in the lattice and cannot move.'],
      ['Define a covalent bond.', 'A shared pair of electrons between two atoms.'],
      ['Why does graphite conduct?', 'Each C has one delocalised electron that can move between the layers.'],
      ['Describe metallic bonding.', 'Attraction between positive ions in a lattice and a sea of delocalised electrons.'],
      ['How many bonds in N₂?', 'A triple bond (3 shared pairs).']
    ]
  },
  /* ======================= 3 ======================= */
  {
    id: 3, title: 'Stoichiometry', icon: '⚖️', color: '#ff9f43',
    intro: 'Formulae, equations, relative masses and the mole.',
    sections: [
      { n: '3.1', title: 'Formulae and equations', html: `
<ul><li>The <b>molecular formula</b> is the number and type of different atoms in one molecule (e.g. C₂H₆).</li>
<li>Deduce formulae from models/diagrams by counting atoms.</li>
<li>Word equation → symbol equation → balance → add <b>state symbols</b>: (s), (l), (g), (aq).</li></ul>
<table class="data"><thead><tr><th>Common ions</th><th></th></tr></thead><tbody>
<tr><td>+1</td><td>H⁺, Na⁺, K⁺, Li⁺, Ag⁺, NH₄⁺</td></tr><tr><td>+2</td><td>Mg²⁺, Ca²⁺, Ba²⁺, Cu²⁺, Zn²⁺, Fe²⁺, Pb²⁺</td></tr>
<tr><td>+3</td><td>Al³⁺, Fe³⁺, Cr³⁺</td></tr><tr><td>−1</td><td>Cl⁻, Br⁻, I⁻, OH⁻, NO₃⁻</td></tr>
<tr><td>−2</td><td>O²⁻, SO₄²⁻, CO₃²⁻, SO₃²⁻</td></tr></tbody></table>
<div class="supp">${X}
<ul><li><b>Empirical formula</b>: the simplest whole number ratio of the different atoms or ions in a compound (e.g. C₂H₆ → CH₃).</li>
<li>Deduce ionic formulae from charges: Al³⁺ + O²⁻ → Al₂O₃ (charges balance: +6, −6).</li>
<li><b>Ionic equations</b>: show only the ions that react. e.g. Ag⁺(aq) + Cl⁻(aq) → AgCl(s); H⁺(aq) + OH⁻(aq) → H₂O(l).</li></ul></div>
<div class="widget" data-widget="formula-builder"></div>` },
      { n: '3.2', title: 'Relative masses', html: `
<ul><li><b>Relative atomic mass, Ar</b>: the average mass of the isotopes of an element compared to 1/12th of the mass of an atom of carbon-12.</li>
<li><b>Relative molecular mass, Mr</b>: the sum of the relative atomic masses (called relative formula mass for ionic compounds). e.g. Mr of H₂SO₄ = 2 + 32 + 64 = 98.</li>
<li>Reacting masses in simple proportions: if 24 g Mg gives 40 g MgO, then 6 g Mg gives 10 g MgO.</li></ul>
<div class="widget" data-widget="mr-calc"></div>` },
      { n: '3.3', title: 'The mole and the Avogadro constant', html: `
<p>Concentration can be measured in <b>g/dm³</b> or <b>mol/dm³</b>.</p>
<div class="supp">${X}
<ul><li>The <b>mole</b> (mol) is the unit of amount of substance. One mole contains <b>6.02 × 10²³</b> particles (the Avogadro constant).</li>
<li><span class="eq">moles = mass (g) ÷ molar mass (g/mol)</span></li>
<li>Gas volume: <span class="eq">moles = volume ÷ 24 dm³</span> (or 24 000 cm³) at r.t.p.</li>
<li>Solutions: <span class="eq">moles = concentration (mol/dm³) × volume (dm³)</span>; 1 dm³ = 1000 cm³.</li>
<li>g/dm³ = mol/dm³ × Mr.</li></ul>
<h4>Method for reacting-mass problems</h4>
<ol><li>Moles of the known substance.</li><li>Use the equation's mole ratio.</li><li>Convert to mass / volume / concentration.</li></ol>
<p><b>Limiting reactant</b>: the reactant that is used up first; it determines the amount of product. Work out moles of each and compare with the ratio.</p>
<h4>Empirical and molecular formula</h4>
<p>Divide each mass (or %) by Ar → divide by the smallest → whole-number ratio. Molecular formula = empirical × (Mr ÷ empirical Mr).</p>
<h4>Percentages</h4>
<ul><li>% yield = actual ÷ theoretical × 100</li><li>% composition by mass = (Ar × number of atoms) ÷ Mr × 100</li><li>% purity = mass of pure product ÷ mass of impure sample × 100</li></ul>
<p><b>Titration</b>: moles of the known solution → ratio → concentration or volume of the unknown.</p></div>
<div class="widget" data-widget="mole-calc"></div>
<div class="widget" data-widget="empirical"></div>` }
    ],
    cards: [
      ['Define molecular formula.', 'The number and type of different atoms in one molecule.'],
      ['Define empirical formula.', 'The simplest whole number ratio of the different atoms or ions in a compound.'],
      ['Avogadro constant?', '6.02 × 10²³ particles per mole.'],
      ['Molar gas volume at r.t.p.?', '24 dm³ (24 000 cm³).'],
      ['Formula linking moles, concentration and volume?', 'moles = concentration (mol/dm³) × volume (dm³).'],
      ['Mr of CaCO₃?', '40 + 12 + 3(16) = 100'],
      ['Formula of aluminium sulfate?', 'Al₂(SO₄)₃'],
      ['% yield formula?', 'actual yield ÷ theoretical yield × 100']
    ]
  },
  /* ======================= 4 ======================= */
  {
    id: 4, title: 'Electrochemistry', icon: '🔋', color: '#ffcc00',
    intro: 'Electrolysis, electroplating and hydrogen-oxygen fuel cells.',
    sections: [
      { n: '4.1', title: 'Electrolysis', html: `
<p><b>Electrolysis</b> is the decomposition of an ionic compound, when molten or in aqueous solution, by the passage of an electric current.</p>
<ul><li><b>Anode</b> = positive electrode. <b>Cathode</b> = negative electrode. <b>Electrolyte</b> = the molten or aqueous substance that undergoes electrolysis.</li>
<li>Metals or hydrogen form at the <b>cathode</b>; non-metals (other than hydrogen) form at the <b>anode</b>.</li>
<li>Binary molten compound: metal at cathode, non-metal at anode.</li></ul>
<table class="data"><thead><tr><th>Electrolyte (inert electrodes)</th><th>Cathode (−)</th><th>Anode (+)</th><th>Observations</th></tr></thead><tbody>
<tr><td>molten lead(II) bromide</td><td>lead</td><td>bromine</td><td>grey/silvery metal; red-brown vapour</td></tr>
<tr><td>concentrated aqueous sodium chloride</td><td>hydrogen</td><td>chlorine</td><td>bubbles at both; pale yellow-green gas at anode; solution becomes NaOH</td></tr>
<tr><td>dilute sulfuric acid</td><td>hydrogen</td><td>oxygen</td><td>bubbles at both; twice the volume at cathode</td></tr></tbody></table>
<p>Inert electrodes are made of <b>platinum</b> or <b>carbon (graphite)</b>.</p>
<h4>Electroplating</h4>
<p>Metal objects are electroplated to improve their <b>appearance</b> and <b>resistance to corrosion</b>. The object is the <b>cathode</b>, the anode is the <b>plating metal</b>, and the electrolyte is an aqueous solution containing <b>ions of the plating metal</b>.</p>
<div class="supp">${X}
<h4>Transfer of charge</h4>
<ul><li><b>Electrons</b> move through the external circuit from the anode to the cathode.</li>
<li>At the electrodes, ions gain electrons (cathode) or lose electrons (anode).</li>
<li><b>Ions</b> move through the electrolyte: cations to the cathode, anions to the anode.</li></ul>
<h4>Aqueous copper(II) sulfate</h4>
<table class="data"><tbody>
<tr><th>Carbon electrodes</th><td>Cathode: copper deposited (pink-brown). Anode: oxygen bubbles. Blue colour fades (Cu²⁺ removed).</td></tr>
<tr><th>Copper electrodes</th><td>Cathode: copper deposited, gains mass. Anode: copper dissolves, loses mass (Cu → Cu²⁺ + 2e⁻). Blue colour stays the same.</td></tr></tbody></table>
<h4>Aqueous halides (dilute vs concentrated)</h4>
<ul><li>Cathode: hydrogen forms unless the metal is less reactive than hydrogen (e.g. copper, silver), in which case the metal forms.</li>
<li>Anode: <b>concentrated</b> halide → halogen (e.g. chlorine). <b>Dilute</b> halide → oxygen.</li></ul>
<h4>Half-equations</h4>
<p>Cathode (reduction): <span class="eq">2H⁺ + 2e⁻ → H₂</span>, <span class="eq">Cu²⁺ + 2e⁻ → Cu</span>, <span class="eq">Pb²⁺ + 2e⁻ → Pb</span><br>
Anode (oxidation): <span class="eq">2Cl⁻ → Cl₂ + 2e⁻</span>, <span class="eq">2Br⁻ → Br₂ + 2e⁻</span>, <span class="eq">4OH⁻ → O₂ + 2H₂O + 4e⁻</span></p></div>
<div class="widget" data-widget="electrolysis"></div>` },
      { n: '4.2', title: 'Hydrogen-oxygen fuel cells', html: `
<p>A hydrogen-oxygen fuel cell uses hydrogen and oxygen to produce <b>electricity</b>, with <b>water as the only chemical product</b>: 2H₂ + O₂ → 2H₂O.</p>
<div class="supp">${X}
<div class="two-col"><div><h4>Advantages vs petrol engines</h4><ul><li>Only product is water – no CO₂, CO, or oxides of nitrogen.</li><li>More efficient; fewer moving parts.</li></ul></div>
<div><h4>Disadvantages</h4><ul><li>Hydrogen is a gas – hard to store, needs large tanks / high pressure.</li><li>Hydrogen is flammable/explosive.</li><li>Few refuelling stations.</li><li>Hydrogen is often produced from fossil fuels, which releases CO₂.</li></ul></div></div></div>` }
    ],
    cards: [
      ['Define electrolysis.', 'Decomposition of an ionic compound, when molten or in aqueous solution, by the passage of an electric current.'],
      ['Which electrode is the anode?', 'The positive electrode.'],
      ['Products of electrolysis of concentrated NaCl(aq)?', 'Cathode: hydrogen; anode: chlorine; solution: NaOH.'],
      ['Products of electrolysis of dilute H₂SO₄?', 'Cathode: hydrogen; anode: oxygen.'],
      ['In electroplating, the object is the…?', 'Cathode.'],
      ['Half-equation at the anode for chloride ions?', '2Cl⁻ → Cl₂ + 2e⁻'],
      ['What happens at a copper anode in CuSO₄(aq)?', 'Copper atoms lose electrons and dissolve: Cu → Cu²⁺ + 2e⁻.'],
      ['Only chemical product of a hydrogen-oxygen fuel cell?', 'Water.']
    ]
  },
  /* ======================= 5 ======================= */
  {
    id: 5, title: 'Chemical energetics', icon: '🔥', color: '#ff5e57',
    intro: 'Exothermic and endothermic reactions, reaction pathway diagrams and bond energies.',
    sections: [
      { n: '5.1', title: 'Exothermic and endothermic reactions', html: `
<ul><li><b>Exothermic</b>: transfers thermal energy <b>to</b> the surroundings → temperature of surroundings <b>increases</b>. e.g. combustion, neutralisation, many displacement reactions.</li>
<li><b>Endothermic</b>: takes in thermal energy <b>from</b> the surroundings → temperature <b>decreases</b>. e.g. thermal decomposition, dissolving ammonium nitrate, photosynthesis.</li>
<li><b>Reaction pathway diagrams</b>: exothermic – products lower than reactants; endothermic – products higher than reactants.</li></ul>
<div class="widget" data-widget="energy-profile"></div>
<div class="supp">${X}
<ul><li>The transfer of thermal energy during a reaction is the <b>enthalpy change, ΔH</b>. ΔH is <b>negative</b> for exothermic and <b>positive</b> for endothermic reactions.</li>
<li><b>Activation energy, Ea</b>: the minimum energy that colliding particles must have to react.</li>
<li>On a pathway diagram, label: reactants, products, ΔH (arrow from reactant level to product level) and Ea (arrow from reactant level to the top of the hump).</li>
<li><b>Bond breaking is endothermic</b>; <b>bond making is exothermic</b>.</li>
<li><span class="eq">ΔH = (energy to break bonds) − (energy released making bonds)</span>. If more energy is released making bonds, ΔH is negative (exothermic).</li></ul></div>
<div class="widget" data-widget="bond-energy"></div>` }
    ],
    cards: [
      ['Exothermic: what happens to the temperature of the surroundings?', 'It increases.'],
      ['Sign of ΔH for an endothermic reaction?', 'Positive.'],
      ['Define activation energy.', 'The minimum energy that colliding particles must have to react.'],
      ['Is bond breaking exothermic or endothermic?', 'Endothermic.'],
      ['Formula for ΔH using bond energies?', 'ΔH = bonds broken − bonds made.']
    ]
  },
  /* ======================= 6 ======================= */
  {
    id: 6, title: 'Chemical reactions', icon: '⚗️', color: '#1dd1a1',
    intro: 'Physical and chemical change, rates of reaction, equilibrium (Haber and Contact processes) and redox.',
    sections: [
      { n: '6.1', title: 'Physical and chemical changes', html: `
<div class="two-col"><div><h4>Physical change</h4><ul><li>No new substance formed.</li><li>Usually easily reversed.</li><li>e.g. melting, dissolving, boiling.</li></ul></div>
<div><h4>Chemical change</h4><ul><li>New substance(s) formed.</li><li>Usually hard to reverse; often an energy change, colour change, gas or precipitate.</li><li>e.g. burning, rusting, neutralisation.</li></ul></div></div>` },
      { n: '6.2', title: 'Rate of reaction', html: `
<p>Rate <b>increases</b> when you increase: <b>concentration</b> of solutions, <b>pressure</b> of gases, <b>surface area</b> of solids (smaller pieces / powder), <b>temperature</b>; or add a <b>catalyst</b> (including enzymes).</p>
<p>A <b>catalyst</b> increases the rate of a reaction and is <b>unchanged</b> at the end of the reaction.</p>
<h4>Practical methods</h4>
<ul><li><b>Gas formation</b>: collect the gas in a <b>gas syringe</b> (or upturned measuring cylinder) and record volume against time.</li>
<li><b>Change in mass</b>: reaction flask on a <b>balance</b>; mass decreases as gas escapes (cotton wool plug lets gas out but not acid spray).</li></ul>
<p><b>Interpreting graphs</b>: steeper gradient = faster rate. The curve levels off when a reactant is used up. The final volume depends on the amount of limiting reactant, not the rate.</p>
<div class="widget" data-widget="rate-sim"></div>
<div class="supp">${X}
<h4>Collision theory</h4>
<p>Particles must <b>collide</b> with energy ≥ <b>activation energy</b> to react.</p>
<table class="data"><tbody>
<tr><th>Concentration / pressure ↑</th><td>more particles per unit volume → more frequent collisions</td></tr>
<tr><th>Surface area ↑</th><td>more particles exposed → more frequent collisions</td></tr>
<tr><th>Temperature ↑</th><td>particles have more kinetic energy → move faster → more frequent collisions <b>and</b> a greater proportion of collisions have energy ≥ Ea</td></tr>
<tr><th>Catalyst</th><td>provides a pathway with <b>lower activation energy</b> → more collisions are successful</td></tr></tbody></table>
<p><b>Evaluating methods</b>: gas syringes measure small volumes accurately but have a maximum volume; measuring over water is unsuitable for soluble gases (e.g. CO₂ dissolves slightly, NH₃ very soluble); mass-loss is poor for gases of low Mr like hydrogen (small change in mass).</p></div>` },
      { n: '6.3', title: 'Reversible reactions and equilibrium', html: `
<p>Some reactions are <b>reversible</b>, shown by the symbol <b>⇌</b>.</p>
<ul><li>Heating hydrated copper(II) sulfate: <span class="eq">CuSO₄·5H₂O ⇌ CuSO₄ + 5H₂O</span>. Blue → white on heating; adding water turns white → blue.</li>
<li>Hydrated cobalt(II) chloride: <span class="eq">CoCl₂·6H₂O ⇌ CoCl₂ + 6H₂O</span>. Pink → blue on heating; adding water turns blue → pink.</li></ul>
<div class="supp">${X}
<p>A reversible reaction in a <b>closed system</b> is at <b>equilibrium</b> when the rate of the forward reaction equals the rate of the reverse reaction and the concentrations of reactants and products are <b>no longer changing</b>.</p>
<h4>Position of equilibrium</h4>
<table class="data"><tbody>
<tr><th>Temperature ↑</th><td>shifts in the <b>endothermic</b> direction</td></tr>
<tr><th>Pressure ↑ (gases)</th><td>shifts to the side with <b>fewer moles of gas</b></td></tr>
<tr><th>Concentration of a reactant ↑</th><td>shifts to the <b>right</b> (to use it up)</td></tr>
<tr><th>Catalyst</th><td><b>no change</b> in position; equilibrium is reached faster</td></tr></tbody></table>
<div class="widget" data-widget="equilibrium"></div>
<div class="two-col"><div><h4>Haber process</h4>
<p><span class="eq">N₂(g) + 3H₂(g) ⇌ 2NH₃(g)</span> (forward exothermic)</p>
<ul><li>Hydrogen from <b>methane</b>; nitrogen from <b>air</b>.</li><li><b>450 °C, 20 000 kPa (200 atm), iron catalyst</b>.</li>
<li>Lower T would increase yield but rate too slow → 450 °C is a compromise.</li><li>Higher pressure increases yield (4 mol gas → 2 mol) and rate, but very high pressure is expensive and dangerous.</li><li>Iron catalyst increases rate (not yield).</li></ul></div>
<div><h4>Contact process</h4>
<p><span class="eq">2SO₂(g) + O₂(g) ⇌ 2SO₃(g)</span> (forward exothermic)</p>
<ul><li>SO₂ from <b>burning sulfur</b> or <b>roasting sulfide ores</b>; oxygen from <b>air</b>.</li><li><b>450 °C, 200 kPa (2 atm), vanadium(V) oxide catalyst</b>.</li>
<li>450 °C: compromise between rate and yield.</li><li>Only 2 atm: the equilibrium already lies far to the right, so a high pressure is not worth the cost.</li></ul></div></div></div>` },
      { n: '6.4', title: 'Redox', html: `
<ul><li>A <b>Roman numeral</b> shows the oxidation number of an element in a compound, e.g. iron(III) oxide = Fe₂O₃, copper(II) sulfate.</li>
<li><b>Redox</b> reactions involve simultaneous oxidation and reduction.</li>
<li><b>Oxidation</b> = gain of oxygen. <b>Reduction</b> = loss of oxygen. e.g. CuO + H₂ → Cu + H₂O: CuO is reduced, H₂ is oxidised.</li></ul>
<div class="supp">${X}
<p><b>OIL RIG</b>: Oxidation Is Loss (of electrons), Reduction Is Gain.</p>
<ul><li>Oxidation: <b>loss of electrons</b> / <b>increase in oxidation number</b>. Reduction: <b>gain of electrons</b> / <b>decrease in oxidation number</b>.</li>
<li>Rules: uncombined element = 0; monatomic ion = its charge; sum in a compound = 0; sum in an ion = the ion's charge. (O is usually −2, H usually +1.)</li>
<li><b>Oxidising agent</b>: oxidises another substance and is itself reduced. <b>Reducing agent</b>: reduces another substance and is itself oxidised.</li>
<li>Tests: <b>acidified aqueous potassium manganate(VII)</b> (an oxidising agent) turns from <b>purple to colourless</b> when a reducing agent is present. <b>Aqueous potassium iodide</b> (a reducing agent) turns from <b>colourless to brown</b> (iodine formed) when an oxidising agent is present.</li></ul></div>
<div class="widget" data-widget="oxnum"></div>` }
    ],
    cards: [
      ['Name five factors that affect rate.', 'Concentration, pressure, surface area, temperature, catalyst.'],
      ['How does a catalyst increase rate?', 'Provides a pathway with lower activation energy.'],
      ['Haber process conditions?', '450 °C, 200 atm, iron catalyst.'],
      ['Contact process conditions?', '450 °C, 2 atm, vanadium(V) oxide catalyst.'],
      ['Effect of a catalyst on equilibrium position?', 'None – equilibrium is reached faster.'],
      ['Two features of dynamic equilibrium?', 'Forward rate = reverse rate; concentrations no longer change.'],
      ['OIL RIG?', 'Oxidation Is Loss, Reduction Is Gain (of electrons).'],
      ['Define reducing agent.', 'A substance that reduces another substance and is itself oxidised.'],
      ['Colour change of anhydrous cobalt(II) chloride with water?', 'Blue → pink.']
    ]
  });
})();
