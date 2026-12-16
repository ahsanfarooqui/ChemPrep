/* Periodic table data. Relative atomic masses follow the values printed on the
   Cambridge IGCSE 0620 data sheet (rounded; Cl = 35.5). "–" = no stable isotope / not listed. */
(function () {
  const RAW = [
    // Z, symbol, name, Ar, category, group(1-18), period
    [1,'H','hydrogen',1,'nonmetal',1,1],[2,'He','helium',4,'noble',18,1],
    [3,'Li','lithium',7,'alkali',1,2],[4,'Be','beryllium',9,'alkaline',2,2],[5,'B','boron',11,'metalloid',13,2],[6,'C','carbon',12,'nonmetal',14,2],[7,'N','nitrogen',14,'nonmetal',15,2],[8,'O','oxygen',16,'nonmetal',16,2],[9,'F','fluorine',19,'halogen',17,2],[10,'Ne','neon',20,'noble',18,2],
    [11,'Na','sodium',23,'alkali',1,3],[12,'Mg','magnesium',24,'alkaline',2,3],[13,'Al','aluminium',27,'post',13,3],[14,'Si','silicon',28,'metalloid',14,3],[15,'P','phosphorus',31,'nonmetal',15,3],[16,'S','sulfur',32,'nonmetal',16,3],[17,'Cl','chlorine',35.5,'halogen',17,3],[18,'Ar','argon',40,'noble',18,3],
    [19,'K','potassium',39,'alkali',1,4],[20,'Ca','calcium',40,'alkaline',2,4],[21,'Sc','scandium',45,'transition',3,4],[22,'Ti','titanium',48,'transition',4,4],[23,'V','vanadium',51,'transition',5,4],[24,'Cr','chromium',52,'transition',6,4],[25,'Mn','manganese',55,'transition',7,4],[26,'Fe','iron',56,'transition',8,4],[27,'Co','cobalt',59,'transition',9,4],[28,'Ni','nickel',59,'transition',10,4],[29,'Cu','copper',64,'transition',11,4],[30,'Zn','zinc',65,'transition',12,4],[31,'Ga','gallium',70,'post',13,4],[32,'Ge','germanium',73,'metalloid',14,4],[33,'As','arsenic',75,'metalloid',15,4],[34,'Se','selenium',79,'nonmetal',16,4],[35,'Br','bromine',80,'halogen',17,4],[36,'Kr','krypton',84,'noble',18,4],
    [37,'Rb','rubidium',85,'alkali',1,5],[38,'Sr','strontium',88,'alkaline',2,5],[39,'Y','yttrium',89,'transition',3,5],[40,'Zr','zirconium',91,'transition',4,5],[41,'Nb','niobium',93,'transition',5,5],[42,'Mo','molybdenum',96,'transition',6,5],[43,'Tc','technetium','–','transition',7,5],[44,'Ru','ruthenium',101,'transition',8,5],[45,'Rh','rhodium',103,'transition',9,5],[46,'Pd','palladium',106,'transition',10,5],[47,'Ag','silver',108,'transition',11,5],[48,'Cd','cadmium',112,'transition',12,5],[49,'In','indium',115,'post',13,5],[50,'Sn','tin',119,'post',14,5],[51,'Sb','antimony',122,'metalloid',15,5],[52,'Te','tellurium',128,'metalloid',16,5],[53,'I','iodine',127,'halogen',17,5],[54,'Xe','xenon',131,'noble',18,5],
    [55,'Cs','caesium',133,'alkali',1,6],[56,'Ba','barium',137,'alkaline',2,6],[57,'La','lanthanum',139,'lanthanide',0,8],[58,'Ce','cerium',140,'lanthanide',0,8],[59,'Pr','praseodymium',141,'lanthanide',0,8],[60,'Nd','neodymium',144,'lanthanide',0,8],[61,'Pm','promethium','–','lanthanide',0,8],[62,'Sm','samarium',150,'lanthanide',0,8],[63,'Eu','europium',152,'lanthanide',0,8],[64,'Gd','gadolinium',157,'lanthanide',0,8],[65,'Tb','terbium',159,'lanthanide',0,8],[66,'Dy','dysprosium',163,'lanthanide',0,8],[67,'Ho','holmium',165,'lanthanide',0,8],[68,'Er','erbium',167,'lanthanide',0,8],[69,'Tm','thulium',169,'lanthanide',0,8],[70,'Yb','ytterbium',173,'lanthanide',0,8],[71,'Lu','lutetium',175,'lanthanide',0,8],
    [72,'Hf','hafnium',178,'transition',4,6],[73,'Ta','tantalum',181,'transition',5,6],[74,'W','tungsten',184,'transition',6,6],[75,'Re','rhenium',186,'transition',7,6],[76,'Os','osmium',190,'transition',8,6],[77,'Ir','iridium',192,'transition',9,6],[78,'Pt','platinum',195,'transition',10,6],[79,'Au','gold',197,'transition',11,6],[80,'Hg','mercury',201,'transition',12,6],[81,'Tl','thallium',204,'post',13,6],[82,'Pb','lead',207,'post',14,6],[83,'Bi','bismuth',209,'post',15,6],[84,'Po','polonium','–','post',16,6],[85,'At','astatine','–','halogen',17,6],[86,'Rn','radon','–','noble',18,6],
    [87,'Fr','francium','–','alkali',1,7],[88,'Ra','radium','–','alkaline',2,7],[89,'Ac','actinium','–','actinide',0,9],[90,'Th','thorium',232,'actinide',0,9],[91,'Pa','protactinium',231,'actinide',0,9],[92,'U','uranium',238,'actinide',0,9],[93,'Np','neptunium','–','actinide',0,9],[94,'Pu','plutonium','–','actinide',0,9],[95,'Am','americium','–','actinide',0,9],[96,'Cm','curium','–','actinide',0,9],[97,'Bk','berkelium','–','actinide',0,9],[98,'Cf','californium','–','actinide',0,9],[99,'Es','einsteinium','–','actinide',0,9],[100,'Fm','fermium','–','actinide',0,9],[101,'Md','mendelevium','–','actinide',0,9],[102,'No','nobelium','–','actinide',0,9],[103,'Lr','lawrencium','–','actinide',0,9],
    [104,'Rf','rutherfordium','–','transition',4,7],[105,'Db','dubnium','–','transition',5,7],[106,'Sg','seaborgium','–','transition',6,7],[107,'Bh','bohrium','–','transition',7,7],[108,'Hs','hassium','–','transition',8,7],[109,'Mt','meitnerium','–','unknown',9,7],[110,'Ds','darmstadtium','–','unknown',10,7],[111,'Rg','roentgenium','–','unknown',11,7],[112,'Cn','copernicium','–','unknown',12,7],[113,'Nh','nihonium','–','unknown',13,7],[114,'Fl','flerovium','–','unknown',14,7],[115,'Mc','moscovium','–','unknown',15,7],[116,'Lv','livermorium','–','unknown',16,7],[117,'Ts','tennessine','–','unknown',17,7],[118,'Og','oganesson','–','unknown',18,7]
  ];

  // Electrons per shell. Madelung filling order with the common exceptions applied.
  const ORDER = ['1s','2s','2p','3s','3p','4s','3d','4p','5s','4d','5p','6s','4f','5d','6p','7s','5f','6d','7p'];
  const CAP = { s: 2, p: 6, d: 10, f: 14 };
  const EXC = { 24: { '4s': 1, '3d': 5 }, 29: { '4s': 1, '3d': 10 }, 41: { '5s': 1, '4d': 4 }, 42: { '5s': 1, '4d': 5 },
    44: { '5s': 1, '4d': 7 }, 45: { '5s': 1, '4d': 8 }, 46: { '5s': 0, '4d': 10 }, 47: { '5s': 1, '4d': 10 },
    57: { '4f': 0, '5d': 1 }, 58: { '4f': 1, '5d': 1 }, 64: { '4f': 7, '5d': 1 }, 78: { '6s': 1, '5d': 9 }, 79: { '6s': 1, '5d': 10 },
    89: { '5f': 0, '6d': 1 }, 90: { '5f': 0, '6d': 2 }, 91: { '5f': 2, '6d': 1 }, 92: { '5f': 3, '6d': 1 }, 93: { '5f': 4, '6d': 1 }, 96: { '5f': 7, '6d': 1 }, 103: { '6d': 0, '7p': 1 } };
  function shells(z) {
    const fill = {}; let left = z;
    for (const o of ORDER) { const n = Math.min(left, CAP[o[1]]); fill[o] = n; left -= n; if (!left) break; }
    if (EXC[z]) Object.assign(fill, EXC[z]);
    const sh = [];
    for (const o in fill) { const n = +o[0]; sh[n - 1] = (sh[n - 1] || 0) + fill[o]; }
    return Array.from(sh, v => v || 0);
  }

  const GAS = new Set([1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86]);
  const LIQ = new Set([35, 80]);

  // Syllabus-relevant notes for quick reference
  const NOTES = {
    H: 'Test: lighted splint → "squeaky pop". Formed at the cathode in electrolysis of dilute acids and many aqueous solutions. Fuel cells: 2H₂ + O₂ → 2H₂O.',
    He: 'Noble gas: full outer shell, unreactive and monatomic.',
    Li: 'Group I. Flame test: red. Soft metal; reacts with cold water to give LiOH + H₂.',
    C: 'Giant covalent forms: diamond (cutting tools) and graphite (lubricant, electrodes). Coke is the fuel and reducing agent in the blast furnace. Placed in the reactivity series between Al and Zn.',
    N: '≈78% of clean, dry air. Source of N₂ for the Haber process. Triple bond in N₂.',
    O: '≈21% of clean, dry air. Test: relights a glowing splint. Formed at the anode in electrolysis of dilute H₂SO₄.',
    F: 'Group VII, the most reactive halogen.',
    Ne: 'Noble gas: full outer shell (2,8).',
    Na: 'Group I. Flame test: yellow. Reacts vigorously with cold water: 2Na + 2H₂O → 2NaOH + H₂. All sodium salts are soluble.',
    Mg: 'Reacts with steam → MgO + H₂; with dilute HCl → MgCl₂ + H₂. Used for sacrificial protection.',
    Al: 'Ore: bauxite. Extracted by electrolysis of Al₂O₃ dissolved in molten cryolite. Protective oxide layer makes it appear unreactive. Low density → aircraft, overhead cables; resists corrosion → food containers. Al₂O₃ is amphoteric.',
    Si: 'Silicon(IV) oxide, SiO₂, is a giant covalent structure similar to diamond (hard, high melting point).',
    P: 'P in NPK fertilisers. Phosphates in water cause deoxygenation.',
    S: 'Burning sulfur gives SO₂ for the Contact process. SO₂ causes acid rain.',
    Cl: 'Group VII. Pale yellow-green gas. Test: bleaches damp litmus paper. Displaces Br⁻ and I⁻. Used to kill microbes in water treatment.',
    Ar: 'Noble gas (2,8,8). Unreactive, monatomic; used to provide an inert atmosphere.',
    K: 'Group I. Flame test: lilac. Very reactive with cold water. K in NPK fertilisers.',
    Ca: 'Flame test: orange-red. Ca²⁺ + NaOH(aq): white ppt, insoluble in excess; no ppt (or slight) with NH₃(aq). Reacts with cold water. CaO used in flue-gas desulfurisation.',
    Cr: 'Transition element. Cr³⁺ + NaOH(aq) or NH₃(aq): green ppt, soluble in excess NaOH(aq). In stainless steel.',
    Mn: 'Transition element. Acidified potassium manganate(VII) changes from purple to colourless when it oxidises a substance.',
    Fe: 'Transition element. Ores: hematite (Fe₂O₃). Extracted in the blast furnace. Fe²⁺: green ppt; Fe³⁺: red-brown ppt (with NaOH or NH₃). Iron catalyst in the Haber process. Rusts in oxygen + water.',
    Ni: 'Transition element. Nickel catalyst for adding hydrogen to alkenes. In stainless steel.',
    Cu: 'Transition element. Flame test: blue-green. Cu²⁺ + NaOH(aq): light-blue ppt; with NH₃(aq): light-blue ppt that dissolves in excess to a dark-blue solution. Wiring (conductivity, ductility). Brass = Cu + Zn.',
    Zn: 'Zn²⁺: white ppt, soluble in excess of both NaOH(aq) and NH₃(aq). Galvanising iron. Brass = Cu + Zn. ZnO is amphoteric.',
    Br: 'Group VII. Red-brown liquid at r.t.p. Aqueous bromine (orange) is decolourised by alkenes.',
    Ag: 'Unreactive (below hydrogen). Silver nitrate is used to test for halide ions: AgCl white, AgBr cream, AgI yellow.',
    I: 'Group VII. Grey-black solid at r.t.p. Potassium iodide turns from colourless to brown when it is oxidised.',
    Ba: 'Flame test: light green. Barium nitrate is used to test for sulfate ions (white ppt of BaSO₄).',
    Pt: 'Inert electrode material in electrolysis.',
    Au: 'Least reactive metal in the syllabus reactivity series; found native.',
    Pb: 'Molten lead(II) bromide electrolysis: lead at the cathode, bromine at the anode. Lead chloride and lead sulfate are insoluble.',
    V: 'Vanadium(V) oxide is the catalyst in the Contact process.',
    Co: 'Anhydrous cobalt(II) chloride turns from blue to pink with water (CoCl₂·6H₂O).'
  };

  const CAT = {
    alkali: 'Alkali metal (Group I)', alkaline: 'Alkaline earth metal (Group II)', transition: 'Transition element',
    post: 'Other metal', metalloid: 'Metalloid', nonmetal: 'Non-metal', halogen: 'Halogen (Group VII)', noble: 'Noble gas (Group VIII)',
    lanthanide: 'Lanthanoid', actinide: 'Actinoid', unknown: 'Synthetic (properties unknown)'
  };
  const ROMAN = { 1: 'I', 2: 'II', 13: 'III', 14: 'IV', 15: 'V', 16: 'VI', 17: 'VII', 18: 'VIII' };

  window.ELEMENTS = RAW.map(([z, sym, name, ar, cat, group, period]) => {
    const sh = shells(z);
    return {
      z, sym, name, ar, cat, catName: CAT[cat], group, period,
      groupLabel: z === 1 ? 'Not in a group' : group ? (ROMAN[group] ? `Group ${ROMAN[group]}` : 'Transition block') : (cat === 'lanthanide' ? 'Lanthanoids' : 'Actinoids'),
      realPeriod: period > 7 ? period - 2 : period,
      shells: sh, config: sh.join(','),
      state: z > 103 ? 'unknown' : GAS.has(z) ? 'gas' : LIQ.has(z) ? 'liquid' : 'solid',
      note: NOTES[sym] || ''
    };
  });
  window.ELEMENT_BY_SYM = Object.fromEntries(window.ELEMENTS.map(e => [e.sym, e]));
  window.CATEGORY_NAMES = CAT;
})();
