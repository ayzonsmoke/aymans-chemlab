const labs = [];
const input = (name, min, max, step, start) => ({
  name,
  min,
  max,
  step,
  start,
});
const choice = (name, list, start = 0) => ({
  ...input(name, 0, list.length - 1, 1, start),
  list,
});
function add(
  spec,
  title,
  art,
  rp,
  aim,
  fields,
  unit,
  calc,
  rule,
  task,
  why,
  answer,
  axis = 0,
) {
  labs.push({
    id: labs.length + 1,
    spec: "3." + spec,
    title,
    art,
    rp,
    aim,
    fields,
    unit,
    calc,
    rule,
    task,
    why,
    answer,
    axis,
  });
}
const volume = input("Volume / cm³", 5, 250, 5, 25),
  mass = input("Mass / g", 0.1, 10, 0.1, 2),
  temp = input("Temperature / K", 280, 360, 1, 298),
  time = input("Time / s", 0, 200, 1, 30),
  concentration = input("Concentration / mol dm⁻³", 0.01, 0.5, 0.01, 0.1),
  mol = "mol dm⁻³",
  energy = "kJ mol⁻¹",
  R = 8.314;
// Solve the charge balance in pH space. The initial sample is always the weak partner.
function titrate(v, c, b, mode) {
  let a = (25 * c) / (25 + v),
    s = (v * b) / (25 + v),
    lo = 0,
    hi = 14;
  for (let i = 0; i < 55; i++) {
    let p = (lo + hi) / 2,
      h = 10 ** -p;
    let residual =
      h -
      1e-14 / h +
      (mode
        ? (a * h) / (h + 1e-14 / 1.8e-5) - s
        : s - (a * 1.74e-5) / (h + 1.74e-5));
    if (residual > 0) lo = p;
    else hi = p;
  }
  return (lo + hi) / 2;
}
add(
  "1.12",
  "Acid–base curves",
  "flask",
  9,
  "Trace a titration and locate the steepest change in pH.",
  [
    input("Titrant / cm³", 0, 60, 0.05, 12.5),
    input("Sample / mol dm⁻³", 0.05, 0.2, 0.01, 0.1),
    input("Titrant / mol dm⁻³", 0.1, 0.25, 0.01, 0.1),
    choice("25 cm³ sample + titrant", [
      "Ethanoic acid + NaOH",
      "Ammonia + HCl",
    ]),
  ],
  "pH",
  titrate,
  "At equivalence, c₁V₁ = c₂V₂. This ideal charge-balance model uses Kₐ = 1.74 × 10⁻⁵ or Kᵦ = 1.8 × 10⁻⁵ at 25 °C. The flask colour represents universal indicator.",
  "Record 24.5, 25 and 25.5 cm³ with the default concentrations. Switch the sample and repeat.",
  "Why is the first equivalence point above pH 7?",
  "Ethanoate accepts protons from water, producing OH⁻. Ammonium in the other titration donates protons. Use smaller additions near equivalence.",
);
add(
  "1.4",
  "Calorimetry",
  "heat",
  2,
  "Measure heat transfer and estimate a molar enthalpy change.",
  [
    input("Temperature rise / K", 0.5, 20, 0.1, 6.8),
    input("Solution mass / g", 25, 150, 1, 50),
    input("Amount reacted / mmol", 10, 100, 1, 25),
  ],
  energy,
  (t, m, n) => (-4.18 * m * t) / n,
  "ΔH = −mcΔT / n. Using J and mmol gives kJ mol⁻¹. Assume c = 4.18 J g⁻¹ K⁻¹ and negligible cup heat capacity.",
  "Compare a 6.8 K rise with 6.0 K at fixed mass and amount.",
  "How does heat loss bias an exothermic result?",
  "A smaller measured rise gives a less negative ΔH. Insulate the cup and extrapolate the cooling line back to mixing.",
);
const metals = ["Mg", "Zn", "Fe", "Cu", "Ag"],
  E = [-2.37, -0.76, -0.44, 0.34, 0.8];
add(
  "1.11",
  "Electrochemical cells",
  "cell",
  8,
  "Pair half-cells and predict the signed voltmeter reading.",
  [choice("Left electrode", metals, 1), choice("Right electrode", metals, 3)],
  "V",
  (a, b) => E[b] - E[a],
  "E° = E°right − E°left with the positive lead on the right. M²⁺/M except Ag⁺/Ag. Standard potentials in V are −2.37, −0.76, −0.44, +0.34, +0.80 in menu order.",
  "Reverse Zn and Cu. Compare the sign and magnitude.",
  "Which way do electrons travel for Zn on the left and Cu on the right?",
  "Zn is oxidised at the negative electrode. Electrons travel through the wire towards Cu. The salt bridge transfers ions.",
);
add(
  "3.16",
  "Thin-layer chromatography",
  "tlc",
  12,
  "Separate a mixture and compare spot positions with a reference.",
  [
    input("Solvent front / mm", 30, 100, 1, 70),
    choice("Mobile phase", ["Less polar", "More polar"]),
    choice("Measured spot", ["A", "B", "C"]),
  ],
  "Spot / mm",
  (f, p, i) =>
    f *
    [
      [0.16, 0.42, 0.71],
      [0.38, 0.68, 0.89],
    ][p][i],
  "Rᶠ = spot distance / solvent-front distance from the pencil baseline. Illustrative silica plate with a reference for B.",
  "Record each spot at 70 mm. Divide by 70 and repeat at 90 mm.",
  "Does matching the reference prove identity?",
  "Different compounds can co-migrate. Compare another solvent or use spectroscopy. Mark the front before it evaporates.",
  0,
);
add(
  "1.2",
  "Standard solution",
  "flask",
  1,
  "Prepare a virtual sodium carbonate standard.",
  [
    input("Na₂CO₃ / g", 0.1, 5, 0.001, 1.325),
    choice("Flask / cm³", ["100", "250", "500"], 1),
  ],
  mol,
  (m, i) => m / 106 / [0.1, 0.25, 0.5][i],
  "c = m / (MᵣV), with V in dm³ and anhydrous Na₂CO₃ of Mᵣ 106.0.",
  "Find the mass for 250 cm³ of 0.100 mol dm⁻³. Transfer all rinsings, make up to the mark and invert to mix.",
  "What happens if the meniscus is above the line?",
  "The amount is unchanged but volume is greater, so concentration is lower.",
);
add(
  "1.2",
  "Carbonate titration",
  "flask",
  1,
  "Use a known standard to determine the concentration of HCl.",
  [
    input("Titre / cm³", 10, 50, 0.05, 25),
    input("Carbonate / mol dm⁻³", 0.01, 0.15, 0.001, 0.05),
    volume,
  ],
  mol,
  (t, c, v) => (2 * c * v) / t,
  "Na₂CO₃ + 2HCl → 2NaCl + CO₂ + H₂O. Acid concentration = 2c(carbonate)V(carbonate) / titre. Volume refers to the carbonate aliquot.",
  "Compare titres 24.95, 25.00 and 26.20 cm³. Use the mean of concordant runs.",
  "Why rinse the burette with the acid?",
  "Residual water would dilute the acid and increase the titre. Water in the conical flask leaves the amount of carbonate unchanged.",
);
add(
  "1.5",
  "Temperature and rate",
  "heat",
  3,
  "Time a fixed endpoint at different temperatures.",
  [temp, input("Activation energy / kJ mol⁻¹", 20, 90, 1, 50)],
  "Time / s",
  (t, e) => 60 * Math.exp(((e * 1000) / R) * (1 / t - 1 / 298)),
  "t = 60 exp[(Eₐ/R)(1/T − 1/298)]. Illustrative clock with rate proportional to 1/t and a 60 s reference at 298 K.",
  "Record the time every 5 K from 290 to 320 K. Compare reciprocal times.",
  "Why keep the endpoint constant?",
  "A common endpoint corresponds to the same extent of reaction. A higher temperature increases the fraction of collisions above Eₐ.",
);
add(
  "1.9",
  "Initial rates",
  "plot",
  7,
  "Infer reaction order by doubling one concentration.",
  [
    concentration,
    choice("Order in A", ["Zero", "First", "Second"], 2),
    input("Rate constant (SI time, mol dm⁻³)", 0.01, 1, 0.01, 0.2),
  ],
  "mol dm⁻³ s⁻¹",
  (c, n, k) => k * c ** n,
  "Initial rate = k[A]ⁿ. Units of k are (mol dm⁻³)¹⁻ⁿ s⁻¹.",
  "Double [A] with other controls fixed. Compare ratios for each order.",
  "Why measure the initial gradient?",
  "Concentrations are known at the start. The magnitude of the tangent gradient for disappearance of A gives its initial rate of loss.",
);
add(
  "1.9",
  "Continuous monitoring",
  "plot",
  7,
  "Follow a first-order reactant as it disappears.",
  [time, concentration, input("k / s⁻¹", 0.005, 0.05, 0.001, 0.02)],
  mol,
  (t, c, k) => c * Math.exp(-k * t),
  "[A] = [A]₀ exp(−kt). Plot ln[A] against time for gradient −k.",
  "Find two consecutive half-lives. Compare with ln(2)/k.",
  "How does doubling the starting concentration affect the half-life?",
  "It stays constant for first-order kinetics. Each halving takes ln(2)/k.",
);
add(
  "3.5",
  "Distillation",
  "heat",
  5,
  "Track the more volatile product through a model distillation.",
  [
    input("Product in liquid / mol %", 0, 100, 1, 30),
    input("Relative volatility", 1, 10, 0.1, 4),
  ],
  "Vapour / mol %",
  (x, a) => (100 * a * x) / (100 + (a - 1) * x),
  "For one equilibrium stage y = αx / [1 + (α−1)x] with fractions x and y. Constant relative volatility, no azeotrope.",
  "Compare vapour and liquid composition. Consider removing an aldehyde as it forms during primary alcohol oxidation.",
  "Why collect the aldehyde promptly?",
  "It limits further oxidation to the acid. A thermometer at the take-off measures vapour temperature and the condenser returns vapour to liquid.",
);
add(
  "3.14",
  "Recrystallisation",
  "flask",
  10,
  "Balance recovery against solvent volume and assess purity.",
  [
    input("Solvent / cm³", 10, 60, 1, 20),
    input("Cold solubility / g per 100 cm³", 0.5, 5, 0.1, 2),
    input("Product / g", 1, 5, 0.1, 3),
  ],
  "Recovered / g",
  (v, s, m) => Math.max(0, m - (v * s) / 100),
  "Recovered mass = starting product − mass soluble when cold, minimum zero. Assume complete hot dissolution and no transfer losses.",
  "Compare melting ranges 120–125 °C and 127–128 °C against a pure reference of 128 °C. Try doubling solvent volume.",
  "Which sample appears purer?",
  "The narrow range near 128 °C suggests greater purity. Impurities typically lower and broaden the melting range. More solvent can reduce recovery.",
);
add(
  "3.14",
  "Liquid purification",
  "flask",
  10,
  "Compare single and repeated solvent extractions.",
  [
    input("Total extractant / cm³", 5, 100, 5, 50),
    input("Equal portions", 1, 6, 1, 2),
    input("Partition coefficient", 1, 10, 0.5, 3),
  ],
  "Recovery / %",
  (v, n, k) => 100 * (1 - (50 / (50 + (k * v) / n)) ** n),
  "For 50 cm³ aqueous phase and K = c(org)/c(aq), fraction left = [50/(50+KV/n)]ⁿ. Ideal immiscible phases.",
  "Compare one 50 cm³ extraction with two 25 cm³ extractions. Consider drying and redistillation of the organic layer.",
  "Does high recovery guarantee a pure liquid?",
  "No. Other solutes may partition too. Remove residual water with a suitable drying agent, then assess the boiling range against reference data at the same pressure.",
  1,
);

add(
  "1.1",
  "Isotope abundance",
  "atom",
  0,
  "Predict the relative atomic mass of chlorine.",
  [input("³⁵Cl abundance / %", 0, 100, 1, 75)],
  "Aᵣ",
  (p) => 37 - 0.02 * p,
  "Weighted mean = [35p + 37(100−p)] / 100. Approximate isotopic masses.",
  "Find a ratio giving Aᵣ = 35.5.",
  "Why is the mean closer to 35?",
  "The lighter isotope contributes three quarters of the atoms.",
);
add(
  "1.1",
  "Time of flight",
  "atom",
  0,
  "Compare flight times for ions with equal kinetic energy.",
  [
    input("Isotopic mass / u", 1, 200, 1, 24),
    input("Flight path / m", 0.2, 3, 0.1, 1),
    input("Kinetic energy / 10⁻¹⁶ J", 1, 8, 0.1, 2),
  ],
  "μs",
  (m, l, e) => 1e6 * l * Math.sqrt((m * 1.661e-27) / (2 * e * 1e-16)),
  "t = L√(m/2Eₖ). Use kg per ion and J. Field-free drift.",
  "Quadruple mass at constant energy.",
  "Why does flight time double?",
  "At fixed kinetic energy speed is proportional to the inverse square root of mass.",
);
add(
  "1.2",
  "Ideal gases",
  "atom",
  0,
  "Predict the volume of an ideal gas.",
  [
    input("Pressure / kPa", 10, 500, 5, 100),
    temp,
    input("Amount / mol", 0.1, 5, 0.1, 1),
  ],
  "dm³",
  (p, t, n) => (n * R * t) / p,
  "pV = nRT. kPa × dm³ gives J. Use absolute temperature.",
  "Double pressure then vary temperature.",
  "When do real gases deviate most?",
  "High pressures and low temperatures make particle volume and attractions significant.",
);
add(
  "1.4",
  "Bond enthalpies",
  "molecule",
  0,
  "Estimate ΔH for H₂ + Cl₂ → 2HCl.",
  [
    input("H–Cl / kJ mol⁻¹", 400, 460, 1, 431),
    input("H–H / kJ mol⁻¹", 400, 450, 1, 436),
    input("Cl–Cl / kJ mol⁻¹", 220, 260, 1, 242),
  ],
  energy,
  (a, b, c) => b + c - 2 * a,
  "ΔH ≈ Σ bonds broken − Σ bonds formed, all gaseous.",
  "Increase H–Cl bond strength by 10.",
  "Why does ΔH decrease by 20?",
  "Two H–Cl bonds form per reaction, each releasing 10 kJ mol⁻¹ more.",
);
add(
  "1.6",
  "Equilibrium shift",
  "plot",
  0,
  "Find the equilibrium composition for A + B ⇌ C.",
  [
    input("Initial A / mol dm⁻³", 0.1, 3, 0.1, 1),
    input("Initial B / mol dm⁻³", 0.1, 3, 0.1, 1),
    input("Kc / dm³ mol⁻¹", 0.1, 20, 0.1, 4),
  ],
  "[C] / mol dm⁻³",
  (a, b, k) =>
    (2 * a * b) /
    (a + b + 1 / k + Math.sqrt((a - b) ** 2 + (2 * (a + b)) / k + 1 / k ** 2)),
  "Initially no C. Solve Kc = x / [(a−x)(b−x)] for x between zero and the smaller starting concentration.",
  "Hold Kc fixed and add A. Compare [C] with initial B.",
  "Why does the graph flatten?",
  "B becomes limiting. More A shifts equilibrium right but cannot produce more C than the original amount of B at constant volume.",
);
add(
  "1.7",
  "Redox titration",
  "flask",
  0,
  "Determine Fe²⁺ concentration from acidified permanganate.",
  [
    input("Titre / cm³", 1, 50, 0.05, 20),
    input("MnO₄⁻ / mol dm⁻³", 0.005, 0.05, 0.001, 0.02),
    volume,
  ],
  mol,
  (v, c, a) => (5 * v * c) / a,
  "MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺. Volume is the iron sample.",
  "Predict the effect of doubling the iron aliquot on the required titre.",
  "Why is a separate indicator unnecessary?",
  "Excess permanganate gives a persistent pale pink colour after all the Fe²⁺ has reacted.",
);
add(
  "1.8",
  "Gibbs free energy",
  "plot",
  0,
  "Find the temperature where feasibility changes.",
  [
    input("Temperature / K", 200, 1200, 5, 300),
    input("ΔH / kJ mol⁻¹", -200, 200, 1, 90),
    input("ΔS / J K⁻¹ mol⁻¹", -300, 300, 1, 150),
  ],
  energy,
  (t, h, s) => h - (t * s) / 1000,
  "ΔG = ΔH − TΔS. Convert entropy to kJ K⁻¹ mol⁻¹. Assume ΔH and ΔS constant.",
  "Locate ΔG = 0 for the defaults and test either side.",
  "Does negative ΔG guarantee a rapid reaction?",
  "No. A large activation barrier can make a feasible process slow.",
);
add(
  "1.10",
  "Partial pressures",
  "plot",
  0,
  "Evaluate Qp for N₂O₄ ⇌ 2NO₂.",
  [
    input("NO₂ mole fraction", 0.01, 0.99, 0.01, 0.4),
    input("Total pressure / kPa", 10, 500, 5, 100),
  ],
  "Qp / kPa",
  (x, p) => (p * x * x) / (1 - x),
  "Qp = p(NO₂)² / p(N₂O₄), where pᵢ = xᵢP. Binary mixture. Qp equals Kp at equilibrium.",
  "Assume Kp = 50 kPa. Find a composition near equilibrium.",
  "What happens immediately after compression at equilibrium?",
  "At unchanged fractions Qp rises above Kp. The mixture shifts towards N₂O₄, the side with fewer gas molecules.",
);
add(
  "1.12",
  "Buffer solutions",
  "flask",
  0,
  "Explore the resistance of an ethanoate buffer to added acid.",
  [
    input("HCl added / mmol", 0, 4, 0.1, 1),
    input("Ethanoate / mmol", 5, 20, 0.5, 10),
    input("Ethanoic acid / mmol", 5, 20, 0.5, 10),
  ],
  "pH",
  (x, b, a) => 4.76 + Math.log10((b - x) / (a + x)),
  "pH ≈ pKₐ + log₁₀[(b−x)/(a+x)]. Assume complete reaction with added strong acid and appreciable amounts of both buffer species.",
  "Compare equal starting amounts of 5 and 20 mmol after adding 4 mmol of HCl.",
  "Why does the more concentrated buffer resist change better at equal volume?",
  "The same added amount changes the base to acid ratio by less.",
);
add(
  "2.1",
  "Period 3 trends",
  "atom",
  0,
  "Investigate the dips in first ionisation energy.",
  [choice("Element", ["Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"], 1)],
  energy,
  (i) => [496, 738, 578, 787, 1012, 1000, 1251, 1521][i],
  "Rounded first ionisation energies for gaseous atoms. Consider nuclear charge, shielding and subshell occupancy.",
  "Compare Mg with Al, then P with S.",
  "Why are Al and S below the general trend?",
  "Al loses a higher-energy 3p electron. S has a paired 3p electron subject to additional repulsion.",
);
add(
  "3.2",
  "Combustion",
  "molecule",
  0,
  "Balance complete combustion of an alkane.",
  [input("Carbon atoms", 1, 12, 1, 4), input("Alkane / mol", 1, 5, 1, 1)],
  "O₂ / mol",
  (n, m) => (m * (3 * n + 1)) / 2,
  "CₙH₂ₙ₊₂ + (3n+1)/2 O₂ → nCO₂ + (n+1)H₂O.",
  "Find oxygen demand for two moles of butane.",
  "What changes in a limited oxygen supply?",
  "Incomplete combustion can produce carbon monoxide or carbon instead of carbon dioxide.",
);
add(
  "3.12",
  "Polymer chains",
  "molecule",
  0,
  "Estimate the mass of an addition polymer chain.",
  [
    input("Repeat units", 100, 5000, 50, 500),
    choice("Monomer", ["Ethene", "Propene", "Chloroethene"]),
  ],
  "Chain Mᵣ",
  (n, i) => n * [28, 42, 62.5][i],
  "Mᵣ ≈ repeat count × monomer Mᵣ. Ignore end groups.",
  "Switch monomers at fixed chain length.",
  "Why does the repeat unit retain all atoms?",
  "Addition opens the π bond and forms new σ bonds without eliminating a small molecule.",
);
// Each case is also a blind identification problem with a unique evidence string.
function deck(spec, title, art, rp, aim, task, rows) {
  let cases = rows.split(";").map((r) => r.split("|"));
  add(
    spec,
    title,
    art,
    rp,
    aim,
    [
      choice(
        "Select a case",
        cases.map((r) => r[0]),
      ),
    ],
    "",
    (i) => cases[i][1],
    "",
    task,
    "",
    "",
  );
  labs.at(-1).cases = cases;
}
deck(
  "2.2",
  "Group 2 tests",
  "tube",
  4,
  "Compare hydroxide and sulfate solubilities.",
  "Use both observations together at comparable concentrations. Precipitation depends on concentration.",
  "Mg²⁺|White Mg(OH)₂ precipitate. Sulfate soluble.|Small Mg²⁺ strongly attracts hydroxide. Hydroxide solubility increases down Group 2.;Ca²⁺|Hydroxide sparingly soluble. Sulfate slightly soluble.|Calcium salts sit between the magnesium and barium extremes. A single white solid rarely identifies the ion.;Ba²⁺|Hydroxide relatively soluble. Dense white sulfate precipitate.|BaSO₄ is very insoluble. Sulfate solubility decreases down the group.;NH₄⁺|Warming with alkali gives a gas turning damp red litmus blue.|NH₄⁺ + OH⁻ → NH₃ + H₂O. Ammonia produces hydroxide ions in water.",
);
deck(
  "2.3",
  "Anion detective",
  "tube",
  4,
  "Use fresh samples to distinguish six anions.",
  "Compare the silver halides. Nitric acid removes carbonate without adding chloride.",
  "Cl⁻|Acidified silver nitrate gives white solid soluble in dilute ammonia.|AgCl dissolves as [Ag(NH₃)₂]⁺ forms.;Br⁻|Acidified silver nitrate gives cream solid soluble only in concentrated ammonia of the two strengths.|AgBr is less soluble than AgCl.;I⁻|Acidified silver nitrate gives yellow solid insoluble in concentrated ammonia.|The complex formation is insufficient to dissolve AgI appreciably.;SO₄²⁻|Acidified barium chloride gives a white precipitate.|Ba²⁺ + SO₄²⁻ → BaSO₄(s). Acid removes interfering carbonate.;CO₃²⁻|Dilute acid releases a gas that clouds limewater.|Carbon dioxide produces calcium carbonate in limewater.;OH⁻|Strongly alkaline sample, no gas with acid and no acidified barium or silver precipitate.|OH⁻ neutralises H⁺ to form water. Alkalinity alone is inconclusive.",
);
deck(
  "2.6",
  "Metal ion tests",
  "tube",
  11,
  "Compare aqueous hydroxide and excess ammonia observations.",
  "Distinguish precipitation from ligand exchange. Note any changes on standing.",
  "Cu²⁺|Pale blue hydroxide. Excess ammonia produces a deep blue solution.|Four ammonia ligands replace four water ligands to give [Cu(NH₃)₄(H₂O)₂]²⁺.;Fe²⁺|Green precipitate, insoluble in excess ammonia, browns in air.|Oxygen oxidises iron(II) hydroxide to iron(III) material.;Fe³⁺|Red-brown precipitate insoluble in excess alkali.|Fe³⁺ + 3OH⁻ → Fe(OH)₃(s), a simplified equation.;Al³⁺|White precipitate dissolves in excess NaOH but remains in excess ammonia.|Amphoteric Al(OH)₃ forms [Al(OH)₄]⁻. Aluminium is a comparison ion.",
);
deck(
  "3.6",
  "Functional group tests",
  "tube",
  6,
  "Identify a single functional group from a test result.",
  "Compare the carbonyl compounds. Treat each observation as evidence within this set.",
  "Ethene|Bromine water loses its orange colour in an addition reaction.|The electron-rich π bond polarises bromine and enables electrophilic addition.;Ethanoic acid|Carbonate gives effervescence of carbon dioxide.|Two acid molecules donate the two protons needed per carbonate ion.;Ethanal|Silver mirror with Tollens’ reagent and orange solid with 2,4-DNPH.|The aldehyde reduces silver(I) to silver and is oxidised to a carboxylate.;Ethanol|Acidified dichromate changes orange to green, negative carbonyl test.|A primary alcohol is oxidised and Cr(VI) is reduced to Cr(III).;Propanone|Orange solid with 2,4-DNPH but no silver mirror.|The ketone contains C=O but resists mild oxidation.",
);

deck(
  "1.3",
  "Molecular shapes",
  "molecule",
  0,
  "Predict bond angles from electron pairs.",
  "Compare the four electron pairs around carbon, nitrogen and oxygen.",
  "CH₄|Four bonding pairs, tetrahedral, 109.5°.|Equal repulsion places the bonds as far apart as possible.;NH₃|Three bonds and one lone pair, pyramidal, about 107°.|A lone pair repels bonding pairs more strongly than another bonding pair.;H₂O|Two bonds and two lone pairs, bent, about 104.5°.|Two lone pairs compress the angle further.;BF₃|Three bonding regions, trigonal planar, 120°.|Boron has only six outer electrons in this structure.;CO₂|Two double bonds, linear, 180°.|Each double bond counts as one region of electron density.",
);
deck(
  "2.4",
  "Period 3 oxides",
  "tube",
  0,
  "Classify oxides by their reactions with water and acids.",
  "Follow the change from ionic to covalent oxides.",
  "Na₂O|Forms a strongly alkaline solution readily.|O²⁻ accepts a proton from water to give two hydroxide ions overall.;MgO|Produces a mildly alkaline suspension.|Only a little magnesium hydroxide dissolves.;Al₂O₃|Insoluble in water but reacts with acids and strong bases.|Amphoteric oxide, forming aluminium salts or aluminates.;SiO₂|Giant covalent acidic oxide, insoluble in water.|Strong Si–O bonds resist hydrolysis. Hot concentrated alkali forms silicate.;SO₃|Forms sulfuric acid with water.|A molecular acidic oxide. Sulfur remains in oxidation state +6.",
);
deck(
  "2.5",
  "Ligand exchange",
  "cell",
  0,
  "Match complex ions to colours and geometry.",
  "Distinguish coordination number from oxidation state.",
  "[Cu(H₂O)₆]²⁺|Pale blue, distorted octahedral.|Six oxygen donors coordinate to copper(II).;[CuCl₄]²⁻|Yellow tetrahedral copper complex.|Four bulky chlorides replace six water molecules. Mixtures can look green.;[Co(H₂O)₆]²⁺|Pink octahedral cobalt complex.|Six neutral ligands leave the charge at +2.;[CoCl₄]²⁻|Blue tetrahedral cobalt complex.|Ligand and geometry changes alter d-orbital splitting and the wavelength absorbed.",
);
deck(
  "3.1",
  "Isomer studio",
  "molecule",
  0,
  "Name four constitutional isomers of C₄H₁₀O.",
  "Locate the longest chain containing the OH group and give it the lowest possible locant.",
  "Butan-1-ol|CH₃CH₂CH₂CH₂OH|Primary alcohol with a straight four-carbon chain.;Butan-2-ol|CH₃CH(OH)CH₂CH₃|Position isomer with a secondary alcohol group.;2-Methylpropan-1-ol|(CH₃)₂CHCH₂OH|Branched skeleton with a terminal OH-bearing carbon.;Ethoxyethane|CH₃CH₂OCH₂CH₃|Functional group isomer. Oxygen links two ethyl groups.",
);
deck(
  "3.3",
  "Substitution or elimination",
  "molecule",
  0,
  "Predict what happens to bromoethane under different conditions.",
  "Track the carbon count and identify the attacking species.",
  "Ethanol|Aqueous hydroxide, substitution.|OH⁻ donates an electron pair to the δ+ carbon. The C–Br pair moves to Br.;Ethene|Hot ethanolic hydroxide, elimination.|A base removes a neighbouring proton as the double bond forms and bromide leaves.;Propanenitrile|Cyanide nucleophile, substitution.|The carbon end of CN⁻ forms a new C–C bond, extending the chain.;Ethylamine|Excess ammonia, substitution followed by proton transfer.|A second ammonia molecule accepts a proton from the alkylammonium ion.",
);
deck(
  "3.4",
  "Alkene additions",
  "molecule",
  0,
  "Predict the main organic product starting from propene.",
  "Account for regioselectivity using carbocation stability.",
  "2-Bromopropane|HBr under ionic conditions.|A secondary carbocation is stabilised by two electron-releasing alkyl groups.;1,2-Dibromopropane|Br₂ in an inert solvent.|One bromine adds to each carbon of the original double bond.;Propan-2-ol|Steam with an acid catalyst.|Hydration favours the route via the secondary carbocation.;Propane|Hydrogen with a nickel catalyst.|Hydrogenation adds one H atom to each alkene carbon.",
);
deck(
  "3.7",
  "Optical activity",
  "molecule",
  0,
  "Classify samples using symmetry and optical rotation.",
  "Look for a tetrahedral carbon with four different groups.",
  "One enantiomer|Pure butan-2-ol sample rotates plane-polarised light clockwise.|Its mirror image rotates light equally in the opposite direction under identical conditions.;Racemate|Equal amounts of mirror-image butan-2-ol molecules, zero net rotation.|The two contributions cancel even though each molecule is chiral.;Achiral alcohol|Propan-2-ol has two identical methyl groups.|There is no asymmetric carbon and the mirror image is superimposable.",
);
deck(
  "3.8",
  "Carbonyl reduction",
  "molecule",
  0,
  "Match a carbonyl compound to its NaBH₄ reduction product.",
  "Follow hydride attack and protonation of the alkoxide.",
  "Propanal|Produces propan-1-ol.|An aldehyde gives a primary alcohol. The terminal carbon gains hydrogen.;Propanone|Produces propan-2-ol.|A ketone gives a secondary alcohol. This carbon bears two methyl groups.;Butan-2-one|Produces racemic butan-2-ol.|Attack on either face of a planar carbonyl is equally likely in an achiral environment.",
);
deck(
  "3.9",
  "Acyl substitution",
  "molecule",
  0,
  "Choose the nucleophile reacting with ethanoyl chloride.",
  "Identify the group that replaces chloride after addition and elimination.",
  "Water|Ethanoic acid and HCl.|Hydrolysis replaces chlorine with OH.;Ethanol|Ethyl ethanoate and HCl.|Oxygen attacks the acyl carbon to form an ester after elimination and proton transfer.;Excess ammonia|Ethanamide and ammonium chloride.|A second ammonia molecule accepts a proton.;Excess methylamine|N-methylethanamide and methylammonium chloride.|The methyl substituent remains on nitrogen.",
);
deck(
  "3.10",
  "Aromatic pathways",
  "molecule",
  0,
  "Recognise electrophilic substitution on benzene.",
  "Compare the electrophile and how aromaticity is restored.",
  "Nitration|NO₂⁺ attacks the ring.|The nitronium ion accepts a π electron pair. Loss of H⁺ restores delocalisation.;Friedel–Crafts acylation|CH₃CO⁺ attacks the ring.|An acylium ion gives phenylethanone after substitution.;Bromination|Polarised Br₂ with a halogen carrier.|The catalyst increases polarisation so the ring can attack electrophilic bromine.",
);
deck(
  "3.11",
  "Amine basicity",
  "molecule",
  0,
  "Compare nitrogen lone-pair availability in water.",
  "Rank the three bases from weakest to strongest.",
  "Phenylamine|Weakest base in this set.|The lone pair is partially delocalised into the ring and less available for protonation.;Ammonia|Intermediate base, no carbon substituents.|Its lone pair is localised but has no electron-releasing alkyl group.;Ethylamine|Strongest base in this set.|The positive inductive effect of ethyl increases electron density at nitrogen.",
);
deck(
  "3.13",
  "Amino acid charge",
  "molecule",
  0,
  "Predict the dominant form of glycine.",
  "Follow the two proton losses as pH rises.",
  "Strongly acidic|⁺H₃NCH₂COOH|Net +1. Both groups are protonated.;Near neutral|⁺H₃NCH₂COO⁻|The zwitterion carries opposite charges but has net charge zero.;Strongly alkaline|H₂NCH₂COO⁻|Net −1. Hydroxide has removed a proton from the ammonium group.",
);
deck(
  "3.15",
  "Proton NMR",
  "plot",
  0,
  "Identify molecules from simplified ¹H spectra.",
  "Use integration for proton counts and splitting for neighbouring protons. Shifts in ppm are approximate.",
  "Ethyl ethanoate|1.3 t (3H), 2.1 s (3H), 4.1 q (2H)|The triplet and quartet reveal an ethyl group. The isolated methyl is next to C=O.;Propanone|2.1 s (6H)|Symmetry makes the two methyl groups equivalent. There are no adjacent hydrogens.;Ethanal|2.2 d (3H), 9.8 q (1H)|The downfield aldehyde proton couples with three equivalent methyl protons.;1-Bromopropane|1.0 t (3H), 1.9 m (2H), 3.4 t (2H)|The CH₂ adjacent to Br is deshielded. The central CH₂ couples to both neighbours.",
);
if (typeof module != "undefined") module.exports = labs;
