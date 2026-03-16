import { useState, useEffect, useRef } from "react";

// ─── Mock API (Replace with real backend calls) ────────────────────────────
const MOCK_DRUGS = [
  // Paracetamol-based
  "Dolo 650","Crocin 500","Crocin Advance","Calpol 500","Calpol 650","Paracip 500","Tylenol 500",
  "Pacimol","Metacin","Pyregesic","P-650","Febrinil","Dolopar","Sumo L","Panadol","T-98",
  // Paracetamol + Ibuprofen combos
  "Combiflam","Ibuclin","Flexon","Ibugesic Plus","Brufen Plus","Maxigesic","Piroflam Plus","Dolokind Plus",
  "Zerodol-P","Hifenac-P",
  // Ibuprofen only
  "Brufen 400","Ibugesic","Advil","Ibutas","Ibucal","Ibupar","Ibugesic 400","Ibugesic 600",
  // Diclofenac / NSAIDs
  "Voveran 50","Dynapar","Diclowin","Cataflam","Zerodol","Hifenac","Nicip","Nimulid","Nimesulide 100",
  "Dolonex","Mobizox","Aspirin 75","Ecosprin 75",
  // Cold & Flu
  "Sinarest","D-Cold","Vicks Action 500","Cheston Cold","Wikoryl","Coldact","Grilinctus","Ascoril",
  "Alex","T-Minic","Okacet Cold","Cetzine Cold","Nasivion","Otrivin","Benadryl Cold","Coldact Plus","D-Cold Total",
  // Antacids
  "Gelusil","Digene","ENO","Gaviscon","Pantocid","Pan 40","Omez 20","Rantac","Zinetac","Aciloc",
  "Rabicip","Nexpro","Razo 20","Gelusil MPS",
  // Antibiotics
  "Azithral 500","Azee","Zithromax","Novamox","Mox","Augmentin 625","Taxim-O","Cefspan","Monocef-O",
  "Oflox","Ciprobid 500","Doxycycline 100",
  // Antihistamines
  "Cetzine","Okacet","Alerid","Levocet","LCZ","Montair-LC","Allegra 120","Telfast","Atarax",
  "Avil 25","Cetirizine 10",
  // Muscle Relaxants
  "Myospaz","Myoril","Tolperitas","Nuberol","Bacloflex","Sirdalud","Thiocol","Relispray","Volini",
  // Vitamins
  "Becosules","Shelcal 500"
];

const DRUG_DB = {
  // ── PARACETAMOL-BASED ──────────────────────────────────────────────────────
  "Dolo 650":        { genericName:"Paracetamol", manufacturer:"Micro Labs Ltd",       category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:650}] },
  "Crocin 500":      { genericName:"Paracetamol", manufacturer:"Haleon (GSK)",         category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:500}] },
  "Crocin Advance":  { genericName:"Paracetamol", manufacturer:"Haleon (GSK)",         category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:500}] },
  "Calpol 500":      { genericName:"Paracetamol", manufacturer:"Haleon (GSK)",         category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:500}] },
  "Calpol 650":      { genericName:"Paracetamol", manufacturer:"Haleon (GSK)",         category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:650}] },
  "Paracip 500":     { genericName:"Paracetamol", manufacturer:"Cipla Ltd",            category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:500}] },
  "Tylenol 500":     { genericName:"Paracetamol", manufacturer:"Johnson & Johnson",    category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:500}] },
  "Pacimol":         { genericName:"Paracetamol", manufacturer:"IPCA Laboratories",    category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:500}] },
  "Metacin":         { genericName:"Paracetamol", manufacturer:"Themis Medicare",      category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:500}] },
  "Pyregesic":       { genericName:"Paracetamol", manufacturer:"Elder Pharma",         category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:500}] },
  "P-650":           { genericName:"Paracetamol", manufacturer:"Mankind Pharma",       category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:650}] },
  "Febrinil":        { genericName:"Paracetamol", manufacturer:"Wockhardt Ltd",        category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:500}] },
  "Dolopar":         { genericName:"Paracetamol", manufacturer:"Zydus Cadila",         category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:500}] },
  "Sumo L":          { genericName:"Paracetamol", manufacturer:"Indoco Remedies",      category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:650}] },
  "Panadol":         { genericName:"Paracetamol", manufacturer:"Haleon (GSK)",         category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:500}] },
  "T-98":            { genericName:"Paracetamol", manufacturer:"FDC Ltd",              category:"ANALGESIC", ingredients:[{name:"Paracetamol",amountMg:650}] },

  // ── PARACETAMOL + IBUPROFEN / ACECLOFENAC COMBOS ─────────────────────────
  "Combiflam":       { genericName:"Ibuprofen + Paracetamol",      manufacturer:"Sanofi India Ltd",  category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:400},{name:"Paracetamol",amountMg:325}] },
  "Ibuclin":         { genericName:"Ibuprofen + Paracetamol",      manufacturer:"Mankind Pharma",    category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:400},{name:"Paracetamol",amountMg:325}] },
  "Flexon":          { genericName:"Ibuprofen + Paracetamol",      manufacturer:"Aristo Pharma",     category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:400},{name:"Paracetamol",amountMg:325}] },
  "Ibugesic Plus":   { genericName:"Ibuprofen + Paracetamol",      manufacturer:"Cipla Ltd",         category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:400},{name:"Paracetamol",amountMg:325}] },
  "Brufen Plus":     { genericName:"Ibuprofen + Paracetamol",      manufacturer:"Abbott India Ltd",  category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:400},{name:"Paracetamol",amountMg:325}] },
  "Maxigesic":       { genericName:"Ibuprofen + Paracetamol",      manufacturer:"AFT Pharma",        category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:400},{name:"Paracetamol",amountMg:500}] },
  "Piroflam Plus":   { genericName:"Ibuprofen + Paracetamol",      manufacturer:"Pirmal Pharma",     category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:400},{name:"Paracetamol",amountMg:325}] },
  "Dolokind Plus":   { genericName:"Ibuprofen + Paracetamol",      manufacturer:"Mankind Pharma",    category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:400},{name:"Paracetamol",amountMg:325}] },
  "Zerodol-P":       { genericName:"Aceclofenac + Paracetamol",    manufacturer:"IPCA Laboratories", category:"NSAID", ingredients:[{name:"Aceclofenac",amountMg:100},{name:"Paracetamol",amountMg:500}] },
  "Hifenac-P":       { genericName:"Aceclofenac + Paracetamol",    manufacturer:"Intas Pharma",      category:"NSAID", ingredients:[{name:"Aceclofenac",amountMg:100},{name:"Paracetamol",amountMg:500}] },

  // ── IBUPROFEN ONLY ────────────────────────────────────────────────────────
  "Brufen 400":      { genericName:"Ibuprofen", manufacturer:"Abbott India Ltd",  category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:400}] },
  "Ibugesic":        { genericName:"Ibuprofen", manufacturer:"Cipla Ltd",         category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:400}] },
  "Advil":           { genericName:"Ibuprofen", manufacturer:"Haleon (GSK)",      category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:400}] },
  "Ibutas":          { genericName:"Ibuprofen", manufacturer:"Alembic Pharma",    category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:400}] },
  "Ibucal":          { genericName:"Ibuprofen", manufacturer:"Elder Pharma",      category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:400}] },
  "Ibupar":          { genericName:"Ibuprofen", manufacturer:"Panacea Biotech",   category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:400}] },
  "Ibugesic 400":    { genericName:"Ibuprofen", manufacturer:"Cipla Ltd",         category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:400}] },
  "Ibugesic 600":    { genericName:"Ibuprofen", manufacturer:"Cipla Ltd",         category:"NSAID", ingredients:[{name:"Ibuprofen",amountMg:600}] },

  // ── DICLOFENAC / NSAIDs ───────────────────────────────────────────────────
  "Voveran 50":      { genericName:"Diclofenac",   manufacturer:"Novartis India Ltd",   category:"NSAID", ingredients:[{name:"Diclofenac",amountMg:50}] },
  "Dynapar":         { genericName:"Diclofenac",   manufacturer:"Troikaa Pharma",       category:"NSAID", ingredients:[{name:"Diclofenac",amountMg:50}] },
  "Diclowin":        { genericName:"Diclofenac",   manufacturer:"Win-Medicare",         category:"NSAID", ingredients:[{name:"Diclofenac",amountMg:50}] },
  "Cataflam":        { genericName:"Diclofenac",   manufacturer:"Novartis India Ltd",   category:"NSAID", ingredients:[{name:"Diclofenac",amountMg:50}] },
  "Zerodol":         { genericName:"Aceclofenac",  manufacturer:"IPCA Laboratories",    category:"NSAID", ingredients:[{name:"Aceclofenac",amountMg:100}] },
  "Hifenac":         { genericName:"Aceclofenac",  manufacturer:"Intas Pharma",         category:"NSAID", ingredients:[{name:"Aceclofenac",amountMg:100}] },
  "Nicip":           { genericName:"Nimesulide",   manufacturer:"Cipla Ltd",            category:"NSAID", ingredients:[{name:"Nimesulide",amountMg:100}] },
  "Nimulid":         { genericName:"Nimesulide",   manufacturer:"Panacea Biotech",      category:"NSAID", ingredients:[{name:"Nimesulide",amountMg:100}] },
  "Nimesulide 100":  { genericName:"Nimesulide",   manufacturer:"Cipla Ltd",            category:"NSAID", ingredients:[{name:"Nimesulide",amountMg:100}] },
  "Dolonex":         { genericName:"Piroxicam",    manufacturer:"Pfizer India",         category:"NSAID", ingredients:[{name:"Piroxicam",amountMg:20}] },
  "Mobizox":         { genericName:"Chlorzoxazone + Paracetamol", manufacturer:"Elder Pharma", category:"NSAID", ingredients:[{name:"Chlorzoxazone",amountMg:250},{name:"Paracetamol",amountMg:500}] },
  "Aspirin 75":      { genericName:"Aspirin",      manufacturer:"Bayer AG",             category:"NSAID", ingredients:[{name:"Aspirin",amountMg:75}] },
  "Ecosprin 75":     { genericName:"Aspirin",      manufacturer:"USV Ltd",              category:"NSAID", ingredients:[{name:"Aspirin",amountMg:75}] },

  // ── COLD & FLU COMBINATIONS ───────────────────────────────────────────────
  "Sinarest":        { genericName:"Paracetamol + Phenylephrine + CPM", manufacturer:"Centaur Pharma",  category:"COLD_FLU", ingredients:[{name:"Paracetamol",amountMg:500},{name:"Chlorpheniramine",amountMg:2},{name:"Phenylephrine",amountMg:10}] },
  "D-Cold":          { genericName:"Paracetamol + Phenylephrine",       manufacturer:"Wockhardt Ltd",   category:"COLD_FLU", ingredients:[{name:"Paracetamol",amountMg:500},{name:"Phenylephrine",amountMg:10}] },
  "Vicks Action 500":{ genericName:"Paracetamol + Phenylephrine + Caffeine", manufacturer:"P&G Health", category:"COLD_FLU", ingredients:[{name:"Paracetamol",amountMg:500},{name:"Phenylephrine",amountMg:10},{name:"Caffeine",amountMg:30}] },
  "Cheston Cold":    { genericName:"Paracetamol + Phenylephrine",       manufacturer:"Cipla Ltd",       category:"COLD_FLU", ingredients:[{name:"Paracetamol",amountMg:500},{name:"Phenylephrine",amountMg:10}] },
  "Wikoryl":         { genericName:"Paracetamol + CPM",                 manufacturer:"FDC Ltd",         category:"COLD_FLU", ingredients:[{name:"Paracetamol",amountMg:500},{name:"Chlorpheniramine",amountMg:2}] },
  "Coldact":         { genericName:"Phenylephrine + CPM",               manufacturer:"Elder Pharma",    category:"COLD_FLU", ingredients:[{name:"Phenylephrine",amountMg:10},{name:"Chlorpheniramine",amountMg:4}] },
  "Grilinctus":      { genericName:"Dextromethorphan + CPM",            manufacturer:"German Remedies", category:"COLD_FLU", ingredients:[{name:"Dextromethorphan",amountMg:10},{name:"Chlorpheniramine",amountMg:2}] },
  "Ascoril":         { genericName:"Ambroxol + Guaifenesin",            manufacturer:"Glenmark Pharma", category:"COLD_FLU", ingredients:[{name:"Ambroxol",amountMg:30},{name:"Guaifenesin",amountMg:100}] },
  "Alex":            { genericName:"Dextromethorphan",                  manufacturer:"Dr. Reddy's",     category:"COLD_FLU", ingredients:[{name:"Dextromethorphan",amountMg:10}] },
  "T-Minic":         { genericName:"Paracetamol + CPM",                 manufacturer:"Torrent Pharma",  category:"COLD_FLU", ingredients:[{name:"Paracetamol",amountMg:500},{name:"Chlorpheniramine",amountMg:2}] },
  "Okacet Cold":     { genericName:"Cetirizine + Paracetamol",          manufacturer:"Cipla Ltd",       category:"COLD_FLU", ingredients:[{name:"Cetirizine",amountMg:5},{name:"Paracetamol",amountMg:500}] },
  "Cetzine Cold":    { genericName:"Cetirizine + Phenylephrine",        manufacturer:"Sun Pharma",      category:"COLD_FLU", ingredients:[{name:"Cetirizine",amountMg:5},{name:"Phenylephrine",amountMg:10}] },
  "Nasivion":        { genericName:"Oxymetazoline",                     manufacturer:"Merck India",     category:"COLD_FLU", ingredients:[{name:"Oxymetazoline",amountMg:0.05}] },
  "Otrivin":         { genericName:"Xylometazoline",                    manufacturer:"Novartis India",  category:"COLD_FLU", ingredients:[{name:"Xylometazoline",amountMg:0.1}] },
  "Benadryl Cold":   { genericName:"Diphenhydramine",                   manufacturer:"Pfizer India",    category:"COLD_FLU", ingredients:[{name:"Diphenhydramine",amountMg:25}] },
  "Coldact Plus":    { genericName:"Paracetamol + PPA + CPM",           manufacturer:"Elder Pharma",    category:"COLD_FLU", ingredients:[{name:"Paracetamol",amountMg:500},{name:"Phenylpropanolamine",amountMg:25},{name:"Chlorpheniramine",amountMg:4}] },
  "D-Cold Total":    { genericName:"Paracetamol + Phenylephrine + Caffeine", manufacturer:"Wockhardt Ltd", category:"COLD_FLU", ingredients:[{name:"Paracetamol",amountMg:500},{name:"Phenylephrine",amountMg:10},{name:"Caffeine",amountMg:30}] },

  // ── ANTACIDS / ACIDITY ────────────────────────────────────────────────────
  "Gelusil":         { genericName:"Al + Mg Hydroxide",   manufacturer:"Pfizer India",              category:"ANTACID", ingredients:[{name:"Aluminium Hydroxide",amountMg:250},{name:"Magnesium Hydroxide",amountMg:250}] },
  "Digene":          { genericName:"Al + Mg Hydroxide",   manufacturer:"Abbott India Ltd",          category:"ANTACID", ingredients:[{name:"Aluminium Hydroxide",amountMg:300},{name:"Magnesium Hydroxide",amountMg:300}] },
  "ENO":             { genericName:"Sodium Bicarbonate",  manufacturer:"Haleon (GSK)",              category:"ANTACID", ingredients:[{name:"Sodium Bicarbonate",amountMg:2320}] },
  "Gaviscon":        { genericName:"Sodium Alginate",     manufacturer:"Reckitt Benckiser",         category:"ANTACID", ingredients:[{name:"Sodium Alginate",amountMg:500}] },
  "Pantocid":        { genericName:"Pantoprazole",        manufacturer:"Sun Pharma",                category:"ANTACID", ingredients:[{name:"Pantoprazole",amountMg:40}] },
  "Pan 40":          { genericName:"Pantoprazole",        manufacturer:"Alkem Laboratories",        category:"ANTACID", ingredients:[{name:"Pantoprazole",amountMg:40}] },
  "Omez 20":         { genericName:"Omeprazole",          manufacturer:"Dr. Reddy's Laboratories",  category:"ANTACID", ingredients:[{name:"Omeprazole",amountMg:20}] },
  "Rantac":          { genericName:"Ranitidine",          manufacturer:"J.B. Chemicals",            category:"ANTACID", ingredients:[{name:"Ranitidine",amountMg:150}] },
  "Zinetac":         { genericName:"Ranitidine",          manufacturer:"Haleon (GSK)",              category:"ANTACID", ingredients:[{name:"Ranitidine",amountMg:150}] },
  "Aciloc":          { genericName:"Ranitidine",          manufacturer:"Cadila Pharma",             category:"ANTACID", ingredients:[{name:"Ranitidine",amountMg:150}] },
  "Rabicip":         { genericName:"Rabeprazole",         manufacturer:"Cipla Ltd",                 category:"ANTACID", ingredients:[{name:"Rabeprazole",amountMg:20}] },
  "Nexpro":          { genericName:"Esomeprazole",        manufacturer:"Sun Pharma",                category:"ANTACID", ingredients:[{name:"Esomeprazole",amountMg:40}] },
  "Razo 20":         { genericName:"Rabeprazole",         manufacturer:"Sun Pharma",                category:"ANTACID", ingredients:[{name:"Rabeprazole",amountMg:20}] },
  "Gelusil MPS":     { genericName:"Al + Mg Hydroxide",   manufacturer:"Pfizer India",              category:"ANTACID", ingredients:[{name:"Aluminium Hydroxide",amountMg:250},{name:"Magnesium Hydroxide",amountMg:250}] },

  // ── ANTIBIOTICS ───────────────────────────────────────────────────────────
  "Azithral 500":    { genericName:"Azithromycin",              manufacturer:"Alembic Pharma",   category:"ANTIBIOTIC", ingredients:[{name:"Azithromycin",amountMg:500}] },
  "Azee":            { genericName:"Azithromycin",              manufacturer:"Cipla Ltd",         category:"ANTIBIOTIC", ingredients:[{name:"Azithromycin",amountMg:500}] },
  "Zithromax":       { genericName:"Azithromycin",              manufacturer:"Pfizer India",      category:"ANTIBIOTIC", ingredients:[{name:"Azithromycin",amountMg:500}] },
  "Novamox":         { genericName:"Amoxicillin",               manufacturer:"Cipla Ltd",         category:"ANTIBIOTIC", ingredients:[{name:"Amoxicillin",amountMg:500}] },
  "Mox":             { genericName:"Amoxicillin",               manufacturer:"Ranbaxy",           category:"ANTIBIOTIC", ingredients:[{name:"Amoxicillin",amountMg:500}] },
  "Augmentin 625":   { genericName:"Amoxicillin + Clavulanate", manufacturer:"Haleon (GSK)",      category:"ANTIBIOTIC", ingredients:[{name:"Amoxicillin",amountMg:500},{name:"Clavulanate",amountMg:125}] },
  "Taxim-O":         { genericName:"Cefixime",                  manufacturer:"Alkem Laboratories",category:"ANTIBIOTIC", ingredients:[{name:"Cefixime",amountMg:200}] },
  "Cefspan":         { genericName:"Cefixime",                  manufacturer:"Glenmark Pharma",   category:"ANTIBIOTIC", ingredients:[{name:"Cefixime",amountMg:200}] },
  "Monocef-O":       { genericName:"Cefixime",                  manufacturer:"Aristo Pharma",     category:"ANTIBIOTIC", ingredients:[{name:"Cefixime",amountMg:200}] },
  "Oflox":           { genericName:"Ofloxacin",                 manufacturer:"Cipla Ltd",         category:"ANTIBIOTIC", ingredients:[{name:"Ofloxacin",amountMg:200}] },
  "Ciprobid 500":    { genericName:"Ciprofloxacin",             manufacturer:"Cadila Pharma",     category:"ANTIBIOTIC", ingredients:[{name:"Ciprofloxacin",amountMg:500}] },
  "Doxycycline 100": { genericName:"Doxycycline",               manufacturer:"Pfizer India",      category:"ANTIBIOTIC", ingredients:[{name:"Doxycycline",amountMg:100}] },

  // ── ANTIHISTAMINES ────────────────────────────────────────────────────────
  "Cetzine":         { genericName:"Cetirizine",                   manufacturer:"Sun Pharma",      category:"ANTIHISTAMINE", ingredients:[{name:"Cetirizine",amountMg:10}] },
  "Okacet":          { genericName:"Cetirizine",                   manufacturer:"Cipla Ltd",        category:"ANTIHISTAMINE", ingredients:[{name:"Cetirizine",amountMg:10}] },
  "Alerid":          { genericName:"Cetirizine",                   manufacturer:"Cipla Ltd",        category:"ANTIHISTAMINE", ingredients:[{name:"Cetirizine",amountMg:10}] },
  "Levocet":         { genericName:"Levocetirizine",               manufacturer:"Cipla Ltd",        category:"ANTIHISTAMINE", ingredients:[{name:"Levocetirizine",amountMg:5}] },
  "LCZ":             { genericName:"Levocetirizine",               manufacturer:"Sun Pharma",       category:"ANTIHISTAMINE", ingredients:[{name:"Levocetirizine",amountMg:5}] },
  "Montair-LC":      { genericName:"Montelukast + Levocetirizine", manufacturer:"Cipla Ltd",        category:"ANTIHISTAMINE", ingredients:[{name:"Montelukast",amountMg:10},{name:"Levocetirizine",amountMg:5}] },
  "Allegra 120":     { genericName:"Fexofenadine",                 manufacturer:"Sanofi India",     category:"ANTIHISTAMINE", ingredients:[{name:"Fexofenadine",amountMg:120}] },
  "Telfast":         { genericName:"Fexofenadine",                 manufacturer:"Sanofi India",     category:"ANTIHISTAMINE", ingredients:[{name:"Fexofenadine",amountMg:120}] },
  "Atarax":          { genericName:"Hydroxyzine",                  manufacturer:"UCB India",        category:"ANTIHISTAMINE", ingredients:[{name:"Hydroxyzine",amountMg:25}] },
  "Avil 25":         { genericName:"Pheniramine",                  manufacturer:"Sanofi India",     category:"ANTIHISTAMINE", ingredients:[{name:"Pheniramine",amountMg:25}] },
  "Cetirizine 10":   { genericName:"Cetirizine",                   manufacturer:"Sun Pharma",       category:"ANTIHISTAMINE", ingredients:[{name:"Cetirizine",amountMg:10}] },

  // ── MUSCLE RELAXANTS ──────────────────────────────────────────────────────
  "Myospaz":         { genericName:"Chlorzoxazone + Paracetamol", manufacturer:"East India Pharma",  category:"MUSCLE_RELAXANT", ingredients:[{name:"Chlorzoxazone",amountMg:250},{name:"Paracetamol",amountMg:300}] },
  "Myoril":          { genericName:"Thiocolchicoside",            manufacturer:"Ipsen Pharma",        category:"MUSCLE_RELAXANT", ingredients:[{name:"Thiocolchicoside",amountMg:8}] },
  "Tolperitas":      { genericName:"Tolperisone",                 manufacturer:"Wockhardt Ltd",       category:"MUSCLE_RELAXANT", ingredients:[{name:"Tolperisone",amountMg:150}] },
  "Nuberol":         { genericName:"Orphenadrine + Paracetamol",  manufacturer:"Searle Pakistan",     category:"MUSCLE_RELAXANT", ingredients:[{name:"Orphenadrine",amountMg:35},{name:"Paracetamol",amountMg:450}] },
  "Bacloflex":       { genericName:"Baclofen",                    manufacturer:"Sun Pharma",          category:"MUSCLE_RELAXANT", ingredients:[{name:"Baclofen",amountMg:10}] },
  "Sirdalud":        { genericName:"Tizanidine",                  manufacturer:"Novartis India",      category:"MUSCLE_RELAXANT", ingredients:[{name:"Tizanidine",amountMg:2}] },
  "Thiocol":         { genericName:"Thiocolchicoside",            manufacturer:"FDC Ltd",             category:"MUSCLE_RELAXANT", ingredients:[{name:"Thiocolchicoside",amountMg:8}] },
  "Relispray":       { genericName:"Diclofenac spray",            manufacturer:"Troikaa Pharma",      category:"MUSCLE_RELAXANT", ingredients:[{name:"Diclofenac",amountMg:1}] },
  "Volini":          { genericName:"Diclofenac gel",              manufacturer:"Sun Pharma",          category:"MUSCLE_RELAXANT", ingredients:[{name:"Diclofenac",amountMg:1}] },

  // ── VITAMINS ──────────────────────────────────────────────────────────────
  "Becosules":       { genericName:"Vitamin B Complex + C", manufacturer:"Pfizer India",  category:"VITAMIN", ingredients:[{name:"Vitamin B1",amountMg:10},{name:"Vitamin B6",amountMg:3},{name:"Vitamin C",amountMg:150}] },
  "Shelcal 500":     { genericName:"Calcium + Vitamin D3",  manufacturer:"Torrent Pharma",category:"VITAMIN", ingredients:[{name:"Calcium Carbonate",amountMg:500},{name:"Vitamin D3",amountMg:0.25}] },
};

const NSAID_INGS = ["ibuprofen","diclofenac","nimesulide","aspirin","naproxen","ketoprofen"];
const ANTIBIOTIC_INGS = ["amoxicillin","azithromycin","ciprofloxacin","doxycycline","metronidazole","levofloxacin","cephalexin"];
const ANTACID_INGS = ["pantoprazole","omeprazole","rabeprazole","esomeprazole","aluminium hydroxide","magnesium hydroxide"];
const SEDATING_AH = ["chlorpheniramine","pheniramine","diphenhydramine","promethazine"];

function analyzeCheck(drugNames) {
  const resolved = drugNames.map(n => ({ name: n, ...(DRUG_DB[n] || { genericName: "Unknown", manufacturer: "Unknown", category: "OTHER", ingredients: [] }) }));
  const unresolved = drugNames.filter(n => !DRUG_DB[n]);
  const rules = [];
  let score = 0;

  const allIngs = (drug) => drug.ingredients.map(i => i.name.toLowerCase());
  const ingMap = {};
  resolved.forEach(drug => {
    drug.ingredients.forEach(ing => {
      const k = ing.name.toLowerCase();
      if (!ingMap[k]) ingMap[k] = [];
      ingMap[k].push(drug.name);
    });
  });

  const dupes = Object.entries(ingMap).filter(([,drugs]) => drugs.length > 1);
  if (dupes.length) {
    score += 50;
    rules.push({ id:1, name:"Duplicate Ingredient", severity:"DANGEROUS", points:50, message:`${dupes.map(([i,d]) => `${i} in ${d.join(" & ")}`).join("; ")}` });
  }

  const nsaidDrugs = resolved.filter(d => allIngs(d).some(i => NSAID_INGS.includes(i)));
  if (nsaidDrugs.length >= 2) { score += 25; rules.push({ id:2, name:"NSAID Stacking", severity:"CAUTION", points:25, message:`${nsaidDrugs.map(d=>d.name).join(", ")} — GI bleeding risk` }); }

  const abDrugs = resolved.filter(d => allIngs(d).some(i => ANTIBIOTIC_INGS.includes(i)));
  if (abDrugs.length >= 2) { score += 20; rules.push({ id:3, name:"Antibiotic Overlap", severity:"CAUTION", points:20, message:`${abDrugs.map(d=>d.name).join(", ")} — resistance risk` }); }

  const hasNsaid = resolved.some(d => allIngs(d).some(i => NSAID_INGS.includes(i)));
  const hasAntacid = resolved.some(d => allIngs(d).some(i => ANTACID_INGS.includes(i)));
  if (hasNsaid && hasAntacid) { score += 10; rules.push({ id:4, name:"NSAID + Antacid", severity:"MILD", points:10, message:"Monitor for reduced effectiveness" }); }

  const sedDrugs = resolved.filter(d => allIngs(d).some(i => SEDATING_AH.includes(i)));
  if (sedDrugs.length >= 2) { score += 15; rules.push({ id:6, name:"Sedating Antihistamines", severity:"CAUTION", points:15, message:`${sedDrugs.map(d=>d.name).join(", ")} — excessive drowsiness` }); }

  const pcmTotal = resolved.reduce((t, d) => t + d.ingredients.filter(i => i.name.toLowerCase()==="paracetamol").reduce((s,i)=>s+i.amountMg,0), 0);
  const pcm = { totalMg: pcmTotal, limitMg: 4000, exceeded: pcmTotal > 4000, percentage: Math.round(pcmTotal/40) };

  const emergency = score >= 75 || pcm.exceeded;
  const finalScore = Math.min(100, score);
  const severity = emergency ? "EMERGENCY" : finalScore >= 76 ? "DANGEROUS" : finalScore >= 51 ? "CAUTION" : finalScore >= 21 ? "MILD" : "SAFE";

  const totalIngs = resolved.reduce((t,d) => t + d.ingredients.length, 0);
  const complexity = totalIngs <= 3 ? "LOW" : totalIngs <= 6 ? "MODERATE" : totalIngs <= 10 ? "HIGH" : "VERY_HIGH";

  const verdicts = {
    EMERGENCY: { v:"STOP — SEEK MEDICAL HELP", icon:"🚨", color:"#ff2d2d" },
    DANGEROUS: { v:"DO NOT TAKE", icon:"🔴", color:"#ff4444" },
    CAUTION: { v:"CONSULT PHARMACIST FIRST", icon:"🟠", color:"#ff8c00" },
    MILD: { v:"TAKE WITH CAUTION", icon:"🟡", color:"#f5a623" },
    SAFE: { v:"SAFE TO TAKE", icon:"✅", color:"#00c48c" },
  };

  return { resolved, unresolved, score: finalScore, severity, rules, pcm, emergency, complexity, totalIngs, verdict: verdicts[severity] };
}

// ─── Category colors & icons ─────────────────────────────────────────────────
const CAT_META = {
  ANALGESIC: { color:"#4ecdc4", label:"Analgesic" },
  NSAID: { color:"#ff6b6b", label:"NSAID" },
  ANTIBIOTIC: { color:"#a8e6cf", label:"Antibiotic" },
  ANTACID: { color:"#ffd93d", label:"Antacid" },
  ANTIHISTAMINE: { color:"#c3b1e1", label:"Antihistamine" },
  COLD_FLU: { color:"#87ceeb", label:"Cold & Flu" },
  ANTIPARASITIC: { color:"#deb887", label:"Antiparasitic" },
  MUSCLE_RELAXANT: { color:"#f4a261", label:"Muscle Relaxant" },
  VITAMIN: { color:"#98fb98", label:"Vitamin" },
  OTHER: { color:"#b0b0b0", label:"Other" },
};

const SEV_CONFIG = {
  SAFE: { bg:"#001a0f", accent:"#00c48c", label:"SAFE", bar:"#00c48c" },
  MILD: { bg:"#1a1200", accent:"#f5a623", label:"MILD", bar:"#f5a623" },
  CAUTION: { bg:"#1a0900", accent:"#ff8c00", label:"CAUTION", bar:"#ff8c00" },
  DANGEROUS: { bg:"#1a0000", accent:"#ff4444", label:"DANGEROUS", bar:"#ff4444" },
  EMERGENCY: { bg:"#1a0000", accent:"#ff2d2d", label:"EMERGENCY", bar:"#ff2d2d" },
};

// ─── Plans config ─────────────────────────────────────────────────────────────
const PLANS = [
  { name:"Free",   price:"₹0",      priceNum:0,    period:"",     features:["5 checks/day","1 profile","Drug database"],                             color:"#555",    razorpayAmount: 0    },
  { name:"Pro",    price:"₹99",     priceNum:99,   period:"/mo",  features:["Unlimited checks","AI explanations","Check history","3 profiles"],      color:"#00c48c", razorpayAmount: 9900 },
  { name:"Family", price:"₹199",    priceNum:199,  period:"/mo",  features:["Everything in Pro","6 family profiles","Monthly reports"],              color:"#a78bfa", razorpayAmount:19900 },
];

// ─── Payment Modal ─────────────────────────────────────────────────────────────
function PaymentModal({ plan, onClose, onSuccess }) {
  const [step, setStep] = useState("details"); // details | processing | success | failed
  const [form, setForm] = useState({ name:"", email:"", phone:"" });
  const [errors, setErrors] = useState({});
  const [payMethod, setPayMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email";
    if (!/^\d{10}$/.test(form.phone)) e.phone = "10-digit number";
    if (payMethod === "upi" && !/^[\w.\-]+@[\w]+$/.test(upiId)) e.upi = "Invalid UPI ID (e.g. name@upi)";
    if (payMethod === "card") {
      if (cardNum.replace(/\s/g,"").length < 16) e.cardNum = "16-digit card number";
      if (!/^\d{2}\/\d{2}$/.test(cardExp)) e.cardExp = "MM/YY format";
      if (cardCvv.length < 3) e.cardCvv = "3-digit CVV";
      if (!cardName.trim()) e.cardName = "Required";
    }
    return e;
  };

  const handlePay = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setStep("processing");
    // Simulate Razorpay processing (2s)
    setTimeout(() => {
      const ok = Math.random() > 0.15; // 85% success rate simulation
      setStep(ok ? "success" : "failed");
      if (ok) setTimeout(() => onSuccess(plan), 1800);
    }, 2200);
  };

  const inp = (extra={}) => ({
    style:{ width:"100%", background:"#0d0d0d", border:"1px solid #222", borderRadius:8, padding:"11px 14px",
      fontSize:13, color:"#ddd", outline:"none", fontFamily:"'DM Sans', sans-serif", boxSizing:"border-box", ...extra.style },
    ...extra
  });

  const fieldErr = (key) => errors[key] ? (
    <div style={{ color:"#ff4444", fontSize:10, marginTop:3, fontFamily:"'DM Mono', monospace" }}>{errors[key]}</div>
  ) : null;

  const formatCard = (v) => v.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();
  const formatExp  = (v) => { const d = v.replace(/\D/g,""); return d.length>=3 ? d.slice(0,2)+"/"+d.slice(2,4) : d; };

  return (
    <div style={{ position:"fixed", inset:0, background:"#000000cc", backdropFilter:"blur(8px)", zIndex:200, display:"flex", alignItems:"flex-end", justifyContent:"center" }}
      onClick={e => e.target===e.currentTarget && onClose()}>
      <div style={{ background:"#0a0a0a", borderRadius:"20px 20px 0 0", width:"100%", maxWidth:480, maxHeight:"90vh", overflowY:"auto", padding:"0 0 32px" }}>

        {/* Handle bar */}
        <div style={{ display:"flex", justifyContent:"center", padding:"12px 0 4px" }}>
          <div style={{ width:36, height:4, borderRadius:2, background:"#222" }} />
        </div>

        {/* Header */}
        <div style={{ padding:"16px 20px 20px", borderBottom:"1px solid #141414" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div>
              <div style={{ fontSize:10, color:"#444", fontFamily:"'DM Mono', monospace", letterSpacing:2, marginBottom:6 }}>UPGRADE TO</div>
              <div style={{ display:"flex", alignItems:"baseline", gap:8 }}>
                <span style={{ fontSize:22, fontWeight:800, color:"#fff", fontFamily:"'Syne', sans-serif" }}>{plan.name}</span>
                <span style={{ fontSize:18, fontWeight:700, color:plan.color, fontFamily:"'DM Mono', monospace" }}>{plan.price}<span style={{ fontSize:11, color:"#555" }}>{plan.period}</span></span>
              </div>
            </div>
            <button onClick={onClose} style={{ background:"#161616", border:"1px solid #222", borderRadius:"50%", width:32, height:32, color:"#666", cursor:"pointer", fontSize:16, display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
          </div>
          {/* Razorpay badge */}
          <div style={{ marginTop:12, display:"flex", alignItems:"center", gap:6 }}>
            <div style={{ background:"#072f5f", border:"1px solid #0f4a8e", borderRadius:6, padding:"3px 8px", fontSize:10, color:"#4d9de0", fontFamily:"'DM Mono', monospace", letterSpacing:0.5 }}>🔒 Secured by Razorpay</div>
            <div style={{ fontSize:10, color:"#333", fontFamily:"'DM Mono', monospace" }}>256-bit SSL</div>
          </div>
        </div>

        <div style={{ padding:"20px 20px 0" }}>

          {/* ── PROCESSING ── */}
          {step === "processing" && (
            <div style={{ textAlign:"center", padding:"48px 0" }}>
              <div style={{ fontSize:40, marginBottom:16, animation:"spin 1s linear infinite", display:"inline-block" }}>⟳</div>
              <div style={{ fontFamily:"'Syne', sans-serif", fontSize:18, fontWeight:700, color:"#fff", marginBottom:8 }}>Processing Payment</div>
              <div style={{ fontSize:12, color:"#555", fontFamily:"'DM Sans', sans-serif" }}>Please wait, do not close this screen...</div>
              <div style={{ marginTop:20, display:"flex", justifyContent:"center", gap:6 }}>
                {[0,1,2].map(i => <div key={i} style={{ width:8, height:8, borderRadius:"50%", background:plan.color, opacity: 0.3, animation:`pulse 1.2s ${i*0.4}s infinite` }} />)}
              </div>
            </div>
          )}

          {/* ── SUCCESS ── */}
          {step === "success" && (
            <div style={{ textAlign:"center", padding:"48px 0" }}>
              <div style={{ fontSize:52, marginBottom:16 }}>✅</div>
              <div style={{ fontFamily:"'Syne', sans-serif", fontSize:20, fontWeight:800, color:"#00c48c", marginBottom:8 }}>Payment Successful!</div>
              <div style={{ fontSize:13, color:"#888", fontFamily:"'DM Sans', sans-serif", marginBottom:4 }}>{plan.name} plan activated</div>
              <div style={{ fontSize:11, color:"#444", fontFamily:"'DM Mono', monospace" }}>Redirecting...</div>
            </div>
          )}

          {/* ── FAILED ── */}
          {step === "failed" && (
            <div style={{ textAlign:"center", padding:"40px 0" }}>
              <div style={{ fontSize:52, marginBottom:16 }}>❌</div>
              <div style={{ fontFamily:"'Syne', sans-serif", fontSize:20, fontWeight:800, color:"#ff4444", marginBottom:8 }}>Payment Failed</div>
              <div style={{ fontSize:13, color:"#888", fontFamily:"'DM Sans', sans-serif", marginBottom:24 }}>Your card was not charged. Please try again.</div>
              <button onClick={() => setStep("details")} style={{ background:plan.color, border:"none", borderRadius:10, padding:"12px 28px", fontSize:13, color:"#000", fontWeight:700, cursor:"pointer", fontFamily:"'DM Mono', monospace" }}>Try Again</button>
            </div>
          )}

          {/* ── DETAILS FORM ── */}
          {step === "details" && (<>

            {/* Contact */}
            <div style={{ marginBottom:20 }}>
              <div style={{ fontSize:10, color:"#444", fontFamily:"'DM Mono', monospace", letterSpacing:1.5, marginBottom:12 }}>CONTACT DETAILS</div>
              <div style={{ display:"grid", gap:10 }}>
                <div>
                  <input {...inp()} placeholder="Full Name" value={form.name}
                    onChange={e => setForm(f=>({...f,name:e.target.value}))} />
                  {fieldErr("name")}
                </div>
                <div>
                  <input {...inp()} placeholder="Email Address" type="email" value={form.email}
                    onChange={e => setForm(f=>({...f,email:e.target.value}))} />
                  {fieldErr("email")}
                </div>
                <div>
                  <input {...inp()} placeholder="Phone Number" type="tel" value={form.phone}
                    onChange={e => setForm(f=>({...f,phone:e.target.value.replace(/\D/g,"").slice(0,10)}))} />
                  {fieldErr("phone")}
                </div>
              </div>
            </div>

            {/* Payment method tabs */}
            <div style={{ marginBottom:16 }}>
              <div style={{ fontSize:10, color:"#444", fontFamily:"'DM Mono', monospace", letterSpacing:1.5, marginBottom:12 }}>PAYMENT METHOD</div>
              <div style={{ display:"flex", gap:8, marginBottom:16 }}>
                {[["upi","📲 UPI"],["card","💳 Card"],["netbanking","🏦 Net Banking"]].map(([id,label]) => (
                  <button key={id} onClick={() => setPayMethod(id)}
                    style={{ flex:1, background: payMethod===id ? `${plan.color}15` : "#0d0d0d",
                      border:`1px solid ${payMethod===id ? plan.color+"60" : "#222"}`,
                      borderRadius:8, padding:"9px 4px", fontSize:10, color: payMethod===id ? plan.color : "#555",
                      cursor:"pointer", fontFamily:"'DM Mono', monospace", letterSpacing:0.3 }}>
                    {label}
                  </button>
                ))}
              </div>

              {/* UPI */}
              {payMethod === "upi" && (
                <div>
                  <input {...inp()} placeholder="Enter UPI ID (e.g. name@paytm)" value={upiId}
                    onChange={e => setUpiId(e.target.value)} />
                  {fieldErr("upi")}
                  <div style={{ marginTop:12, display:"flex", gap:8, flexWrap:"wrap" }}>
                    {["GPay","PhonePe","Paytm","BHIM"].map(app => (
                      <div key={app} style={{ background:"#0d0d0d", border:"1px solid #1e1e1e", borderRadius:8, padding:"6px 12px", fontSize:11, color:"#555", fontFamily:"'DM Mono', monospace" }}>{app}</div>
                    ))}
                  </div>
                </div>
              )}

              {/* Card */}
              {payMethod === "card" && (
                <div style={{ display:"grid", gap:10 }}>
                  <div>
                    <input {...inp()} placeholder="Card Number" value={cardNum}
                      onChange={e => setCardNum(formatCard(e.target.value))} />
                    {fieldErr("cardNum")}
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                    <div>
                      <input {...inp()} placeholder="MM/YY" value={cardExp}
                        onChange={e => setCardExp(formatExp(e.target.value))} />
                      {fieldErr("cardExp")}
                    </div>
                    <div>
                      <input {...inp()} placeholder="CVV" type="password" maxLength={4} value={cardCvv}
                        onChange={e => setCardCvv(e.target.value.replace(/\D/g,"").slice(0,4))} />
                      {fieldErr("cardCvv")}
                    </div>
                  </div>
                  <div>
                    <input {...inp()} placeholder="Name on Card" value={cardName}
                      onChange={e => setCardName(e.target.value)} />
                    {fieldErr("cardName")}
                  </div>
                  <div style={{ display:"flex", gap:8 }}>
                    {["visa","mastercard","rupay","amex"].map(c => (
                      <div key={c} style={{ background:"#161616", border:"1px solid #222", borderRadius:6, padding:"4px 8px", fontSize:9, color:"#444", fontFamily:"'DM Mono', monospace", textTransform:"uppercase", letterSpacing:0.5 }}>{c}</div>
                    ))}
                  </div>
                </div>
              )}

              {/* Net Banking */}
              {payMethod === "netbanking" && (
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8 }}>
                  {["SBI","HDFC","ICICI","Axis","Kotak","PNB"].map(bank => (
                    <button key={bank} style={{ background:"#0d0d0d", border:"1px solid #1e1e1e", borderRadius:8, padding:"12px 8px", fontSize:11, color:"#888", cursor:"pointer", fontFamily:"'DM Mono', monospace" }}
                      onClick={() => { setStep("processing"); setTimeout(() => { setStep("success"); setTimeout(()=>onSuccess(plan),1800); }, 2200); }}>
                      🏦 {bank}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Order summary */}
            <div style={{ background:"#0d0d0d", border:"1px solid #1a1a1a", borderRadius:10, padding:"14px 16px", marginBottom:20 }}>
              <div style={{ fontSize:10, color:"#444", fontFamily:"'DM Mono', monospace", letterSpacing:1, marginBottom:10 }}>ORDER SUMMARY</div>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                <span style={{ fontSize:12, color:"#888", fontFamily:"'DM Sans', sans-serif" }}>Dosetix {plan.name}</span>
                <span style={{ fontSize:12, color:"#ddd", fontFamily:"'DM Mono', monospace" }}>{plan.price}{plan.period}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                <span style={{ fontSize:12, color:"#888", fontFamily:"'DM Sans', sans-serif" }}>GST (18%)</span>
                <span style={{ fontSize:12, color:"#ddd", fontFamily:"'DM Mono', monospace" }}>₹{Math.round(plan.priceNum * 0.18)}</span>
              </div>
              <div style={{ borderTop:"1px solid #1e1e1e", marginTop:8, paddingTop:8, display:"flex", justifyContent:"space-between" }}>
                <span style={{ fontSize:13, color:"#fff", fontFamily:"'DM Sans', sans-serif", fontWeight:600 }}>Total</span>
                <span style={{ fontSize:14, color:plan.color, fontFamily:"'DM Mono', monospace", fontWeight:700 }}>₹{Math.round(plan.priceNum * 1.18)}{plan.period}</span>
              </div>
            </div>

            {/* Pay button */}
            <button onClick={handlePay}
              style={{ width:"100%", background:plan.color, border:"none", borderRadius:12, padding:"15px", fontSize:14, fontWeight:700,
                color: plan.name==="Pro" ? "#000" : "#fff", cursor:"pointer", fontFamily:"'Syne', sans-serif",
                boxShadow:`0 4px 20px ${plan.color}40` }}>
              Pay ₹{Math.round(plan.priceNum * 1.18)} · Activate {plan.name}
            </button>
            <div style={{ textAlign:"center", marginTop:10, fontSize:10, color:"#333", fontFamily:"'DM Mono', monospace" }}>
              Cancel anytime · Instant activation
            </div>
          </>)}
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity:0.3; transform:scale(1); } 50% { opacity:1; transform:scale(1.3); } }
      `}</style>
    </div>
  );
}

// ─── Animated counter ─────────────────────────────────────────────────────────
function Counter({ to, duration = 1000 }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0; const step = to / (duration / 16);
    const t = setInterval(() => { start += step; if (start >= to) { setVal(to); clearInterval(t); } else setVal(Math.floor(start)); }, 16);
    return () => clearInterval(t);
  }, [to]);
  return <span>{val}</span>;
}

// ─── Drug Chip ────────────────────────────────────────────────────────────────
function DrugChip({ name, onRemove }) {
  const info = DRUG_DB[name];
  const cat = info?.category || "OTHER";
  const color = CAT_META[cat]?.color || "#b0b0b0";
  return (
    <div style={{ display:"flex", alignItems:"center", gap:6, background:`${color}18`, border:`1px solid ${color}40`, borderRadius:20, padding:"6px 12px 6px 10px", fontSize:13, fontFamily:"'DM Mono', monospace" }}>
      <span style={{ width:8, height:8, borderRadius:"50%", background:color, flexShrink:0 }} />
      <span style={{ color:"#f0f0f0" }}>{name}</span>
      {info && <span style={{ color:`${color}cc`, fontSize:11 }}>· {CAT_META[cat]?.label}</span>}
      <button onClick={onRemove} style={{ background:"none", border:"none", color:"#666", cursor:"pointer", padding:"0 0 0 4px", fontSize:14, lineHeight:1 }}>×</button>
    </div>
  );
}

// ─── Severity Badge ───────────────────────────────────────────────────────────
function SeverityBadge({ level }) {
  const cfg = SEV_CONFIG[level] || SEV_CONFIG.SAFE;
  return (
    <span style={{ background:cfg.bg, color:cfg.accent, border:`1px solid ${cfg.accent}60`, padding:"3px 10px", borderRadius:12, fontSize:11, fontFamily:"'DM Mono', monospace", letterSpacing:1, fontWeight:700 }}>
      {cfg.label}
    </span>
  );
}

// ─── Score Arc ────────────────────────────────────────────────────────────────
function ScoreArc({ score, severity }) {
  const cfg = SEV_CONFIG[severity] || SEV_CONFIG.SAFE;
  const r = 54; const cx = 70; const cy = 70;
  const circ = 2 * Math.PI * r;
  const arc = (score / 100) * circ * 0.75;
  const dash = `${arc} ${circ}`;
  const rotation = -225;

  return (
    <svg width={140} height={120} style={{ overflow:"visible" }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#ffffff0a" strokeWidth={10} strokeDasharray={`${circ*0.75} ${circ}`} strokeDashoffset={0} strokeLinecap="round" transform={`rotate(${rotation} ${cx} ${cy})`} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={cfg.accent} strokeWidth={10} strokeDasharray={dash} strokeDashoffset={0} strokeLinecap="round" transform={`rotate(${rotation} ${cx} ${cy})`} style={{ filter:`drop-shadow(0 0 8px ${cfg.accent}80)`, transition:"stroke-dasharray 1s ease" }} />
      <text x={cx} y={cy-4} textAnchor="middle" fill="#fff" fontSize={28} fontWeight={800} fontFamily="'Syne', sans-serif">{score}</text>
      <text x={cx} y={cy+16} textAnchor="middle" fill="#666" fontSize={10} fontFamily="'DM Mono', monospace" letterSpacing={1.5}>RISK SCORE</text>
    </svg>
  );
}

// ─── PCM Bar ──────────────────────────────────────────────────────────────────
function PcmBar({ pcm }) {
  const pct = Math.min(100, pcm.percentage);
  const color = pcm.exceeded ? "#ff4444" : pct > 60 ? "#ff8c00" : "#00c48c";
  return (
    <div style={{ marginTop:8 }}>
      <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"#888", fontFamily:"'DM Mono', monospace", marginBottom:6 }}>
        <span>Paracetamol</span>
        <span style={{ color }}>{pcm.totalMg}mg / {pcm.limitMg}mg</span>
      </div>
      <div style={{ height:6, background:"#ffffff10", borderRadius:3, overflow:"hidden" }}>
        <div style={{ height:"100%", width:`${pct}%`, background:color, borderRadius:3, transition:"width 1s ease", boxShadow:`0 0 8px ${color}60` }} />
      </div>
      {pcm.exceeded && <div style={{ color:"#ff4444", fontSize:11, marginTop:4, fontFamily:"'DM Mono', monospace" }}>⚠ Daily limit exceeded</div>}
    </div>
  );
}

// ─── Rule Card ────────────────────────────────────────────────────────────────
function RuleCard({ rule }) {
  const colors = { DANGEROUS:"#ff4444", CAUTION:"#ff8c00", MILD:"#f5a623" };
  const c = colors[rule.severity] || "#00c48c";
  return (
    <div style={{ background:`${c}08`, border:`1px solid ${c}25`, borderLeft:`3px solid ${c}`, borderRadius:8, padding:"12px 14px", marginBottom:8 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
        <span style={{ fontSize:12, fontWeight:700, color:c, fontFamily:"'DM Mono', monospace", letterSpacing:0.5 }}>R{rule.id} · {rule.name.toUpperCase()}</span>
        <span style={{ fontSize:11, color:c, fontFamily:"'DM Mono', monospace" }}>+{rule.points}pts</span>
      </div>
      <p style={{ margin:0, fontSize:12, color:"#aaa", fontFamily:"'DM Sans', sans-serif", lineHeight:1.5 }}>{rule.message}</p>
    </div>
  );
}

// ─── Drug Detail Card ──────────────────────────────────────────────────────────
function DrugCard({ drug, flag }) {
  const cat = drug.category || "OTHER";
  const color = CAT_META[cat]?.color || "#b0b0b0";
  return (
    <div style={{ background:"#0d0d0d", border:`1px solid #1e1e1e`, borderRadius:12, padding:16, marginBottom:10, position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:0, right:0, width:60, height:60, background:`${color}08`, borderRadius:"0 12px 0 60px" }} />
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
        <div>
          <div style={{ fontSize:14, fontWeight:700, color:"#fff", fontFamily:"'Syne', sans-serif" }}>{drug.name}</div>
          <div style={{ fontSize:11, color:"#555", fontFamily:"'DM Mono', monospace", marginTop:2 }}>{drug.genericName}</div>
        </div>
        <span style={{ background:`${color}20`, color, padding:"3px 8px", borderRadius:8, fontSize:10, fontFamily:"'DM Mono', monospace", letterSpacing:0.5 }}>{CAT_META[cat]?.label}</span>
      </div>
      <div style={{ marginTop:10, display:"flex", alignItems:"center", gap:6 }}>
        <span style={{ fontSize:10, color:"#444", fontFamily:"'DM Mono', monospace" }}>🏭</span>
        <span style={{ fontSize:11, color:"#666", fontFamily:"'DM Sans', sans-serif" }}>{drug.manufacturer}</span>
      </div>
      <div style={{ marginTop:10, display:"flex", flexWrap:"wrap", gap:4 }}>
        {drug.ingredients.map((ing, i) => (
          <span key={i} style={{ background:"#1a1a1a", border:"1px solid #2a2a2a", borderRadius:6, padding:"3px 8px", fontSize:10, color:"#aaa", fontFamily:"'DM Mono', monospace" }}>
            {ing.name}{ing.amountMg ? ` ${ing.amountMg}mg` : ""}
          </span>
        ))}
      </div>
      {flag && (
        <div style={{ marginTop:10, background:"#ff000010", border:"1px solid #ff000030", borderRadius:6, padding:"8px 10px" }}>
          <span style={{ fontSize:11, color:"#ff6b6b", fontFamily:"'DM Mono', monospace" }}>⚠ {flag.level}: {flag.reason}</span>
        </div>
      )}
    </div>
  );
}

// ─── History Item ─────────────────────────────────────────────────────────────
function HistoryItem({ item, onClick }) {
  const cfg = SEV_CONFIG[item.severity] || SEV_CONFIG.SAFE;
  return (
    <button onClick={onClick} style={{ width:"100%", background:"#0d0d0d", border:`1px solid #1e1e1e`, borderRadius:10, padding:"12px 14px", cursor:"pointer", textAlign:"left", marginBottom:6, display:"flex", justifyContent:"space-between", alignItems:"center", transition:"border-color 0.2s" }}
      onMouseEnter={e => e.currentTarget.style.borderColor = cfg.accent + "60"}
      onMouseLeave={e => e.currentTarget.style.borderColor = "#1e1e1e"}>
      <div>
        <div style={{ fontSize:12, color:"#ddd", fontFamily:"'DM Sans', sans-serif" }}>{item.drugs.join(" + ")}</div>
        <div style={{ fontSize:10, color:"#555", fontFamily:"'DM Mono', monospace", marginTop:3 }}>{item.date}</div>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
        <span style={{ color:cfg.accent, fontFamily:"'DM Mono', monospace", fontSize:12, fontWeight:700 }}>{item.score}</span>
        <SeverityBadge level={item.severity} />
      </div>
    </button>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function DosetixApp() {
  const [page, setPage] = useState("check"); // check | result | history | drugs | about
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [drugSearch, setDrugSearch] = useState("");
  const [catFilter, setCatFilter] = useState("ALL");
  const inputRef = useRef(null);
  const [payModal, setPayModal] = useState(null);
  const [activePlan, setActivePlan] = useState("Free");

  // Auto-suggest
  useEffect(() => {
    if (query.length < 2) { setSuggestions([]); return; }
    const matches = MOCK_DRUGS.filter(d => d.toLowerCase().includes(query.toLowerCase()) && !selected.includes(d)).slice(0, 6);
    setSuggestions(matches);
  }, [query, selected]);

  const addDrug = (name) => {
    if (!selected.includes(name)) setSelected(prev => [...prev, name]);
    setQuery(""); setSuggestions([]);
    inputRef.current?.focus();
  };

  const runCheck = async () => {
    if (selected.length === 0) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    const res = analyzeCheck(selected);
    setResult(res);
    const entry = { drugs: selected, severity: res.severity, score: res.score, date: new Date().toLocaleString("en-IN", { dateStyle:"medium", timeStyle:"short" }), result: res };
    setHistory(prev => [entry, ...prev.slice(0, 19)]);
    setLoading(false);
    setPage("result");
  };

  const catCounts = {};
  Object.values(DRUG_DB).forEach(d => { catCounts[d.category] = (catCounts[d.category] || 0) + 1; });

  const filteredDrugs = Object.entries(DRUG_DB).filter(([name, info]) => {
    const matchSearch = name.toLowerCase().includes(drugSearch.toLowerCase()) || info.genericName.toLowerCase().includes(drugSearch.toLowerCase()) || info.manufacturer.toLowerCase().includes(drugSearch.toLowerCase());
    const matchCat = catFilter === "ALL" || info.category === catFilter;
    return matchSearch && matchCat;
  });

  const nav = (id) => { setPage(id); };

  return (
    <div style={{ minHeight:"100vh", background:"#060606", color:"#e0e0e0", fontFamily:"'DM Sans', sans-serif", overflowX:"hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0d0d0d; }
        ::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 2px; }
        input::placeholder { color: #333 !important; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes slideUp { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes spin { to { transform: rotate(360deg); } }
        .nav-btn:hover { background: #1a1a1a !important; }
        .nav-btn.active { color: #fff !important; }
        .check-btn:hover { transform: translateY(-1px); box-shadow: 0 8px 30px #00c48c30 !important; }
        .check-btn:active { transform: translateY(0); }
        .suggestion-item:hover { background: #1a1a1a !important; }
      `}</style>

      {/* ── Topbar ── */}
      <div style={{ position:"sticky", top:0, zIndex:100, background:"#060606ee", backdropFilter:"blur(20px)", borderBottom:"1px solid #141414", display:"flex", justifyContent:"space-between", alignItems:"center", padding:"0 24px", height:56 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:28, height:28, background:"linear-gradient(135deg,#00c48c,#00875f)", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>💊</div>
          <span style={{ fontFamily:"'Syne', sans-serif", fontWeight:800, fontSize:16, letterSpacing:-0.5, color:"#fff" }}>Dosetix</span>
          <span style={{ fontSize:9, color:"#333", fontFamily:"'DM Mono', monospace", letterSpacing:2, marginTop:2, display:"none" }}>BETA</span>
        </div>
        <div style={{ display:"flex", gap:4 }}>
          {[["check","⚕ Check"],["history","📋 History"],["drugs","💊 Drugs"],["about","ℹ About"]].map(([id, label]) => (
            <button key={id} className={`nav-btn ${page===id?"active":""}`} onClick={() => nav(id)} style={{ background:"none", border:"none", color: page===id ? "#fff" : "#555", cursor:"pointer", padding:"6px 12px", borderRadius:8, fontSize:12, fontFamily:"'DM Mono', monospace", letterSpacing:0.3, transition:"all 0.15s" }}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:700, margin:"0 auto", padding:"32px 20px 80px" }}>

        {/* ════════════════════ CHECK PAGE ════════════════════ */}
        {page === "check" && (
          <div style={{ animation:"slideUp 0.4s ease" }}>
            <div style={{ marginBottom:32 }}>
              <div style={{ fontSize:11, color:"#333", fontFamily:"'DM Mono', monospace", letterSpacing:3, marginBottom:10 }}>MEDICINE SAFETY ENGINE</div>
              <h1 style={{ fontFamily:"'Syne', sans-serif", fontWeight:800, fontSize:"clamp(28px,5vw,42px)", margin:0, lineHeight:1.05, letterSpacing:-1.5, color:"#fff" }}>
                Check before<br/><span style={{ color:"#00c48c" }}>you take.</span>
              </h1>
              <p style={{ color:"#555", fontSize:13, marginTop:12, lineHeight:1.6, maxWidth:420 }}>Enter the names of medicines you plan to take together. Get instant safety analysis, interaction checks, and company verification.</p>
            </div>

            {/* Input Area */}
            <div style={{ background:"#0d0d0d", border:"1px solid #1e1e1e", borderRadius:16, padding:16, marginBottom:16, transition:"border-color 0.2s" }}>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6, minHeight:36 }}>
                {selected.map(name => <DrugChip key={name} name={name} onRemove={() => setSelected(p => p.filter(n=>n!==name))} />)}
                <div style={{ position:"relative", flex:1, minWidth:160 }}>
                  <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key==="Enter" && suggestions[0]) addDrug(suggestions[0]); if (e.key==="Backspace" && !query && selected.length) setSelected(p=>p.slice(0,-1)); }}
                    placeholder={selected.length ? "Add another medicine..." : "Type medicine name, e.g. Dolo 650..."} style={{ background:"none", border:"none", outline:"none", color:"#fff", fontSize:13, fontFamily:"'DM Sans', sans-serif", width:"100%", padding:"4px 0", minHeight:32 }} />
                  {suggestions.length > 0 && (
                    <div style={{ position:"absolute", top:"calc(100% + 8px)", left:-16, right:-16, background:"#111", border:"1px solid #1e1e1e", borderRadius:12, overflow:"hidden", zIndex:50, boxShadow:"0 20px 60px #000" }}>
                      {suggestions.map(s => {
                        const info = DRUG_DB[s];
                        const cat = info?.category || "OTHER";
                        const col = CAT_META[cat]?.color || "#b0b0b0";
                        return (
                          <button key={s} className="suggestion-item" onClick={() => addDrug(s)} style={{ width:"100%", background:"none", border:"none", padding:"10px 14px", cursor:"pointer", textAlign:"left", display:"flex", alignItems:"center", gap:10, borderBottom:"1px solid #161616" }}>
                            <span style={{ width:8, height:8, borderRadius:"50%", background:col, flexShrink:0 }} />
                            <div>
                              <div style={{ fontSize:13, color:"#ddd", fontFamily:"'DM Sans', sans-serif" }}>{s}</div>
                              <div style={{ fontSize:10, color:"#444", fontFamily:"'DM Mono', monospace" }}>{info?.genericName} · {info?.manufacturer}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Add */}
            <div style={{ marginBottom:24 }}>
              <div style={{ fontSize:10, color:"#333", fontFamily:"'DM Mono', monospace", letterSpacing:2, marginBottom:10 }}>QUICK ADD</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                {["Dolo 650","Combiflam","Pan 40","Sinarest","Brufen 400","Crocin 500","Allegra 120","Augmentin 625"].map(name => (
                  <button key={name} onClick={() => !selected.includes(name) && addDrug(name)} style={{ background: selected.includes(name) ? "#00c48c20" : "#0d0d0d", border: `1px solid ${selected.includes(name) ? "#00c48c60" : "#1e1e1e"}`, borderRadius:8, padding:"5px 10px", fontSize:11, color: selected.includes(name) ? "#00c48c" : "#666", cursor:"pointer", fontFamily:"'DM Mono', monospace", transition:"all 0.15s" }}>
                    {name}
                  </button>
                ))}
              </div>
            </div>

            {/* Run Button */}
            <button className="check-btn" onClick={runCheck} disabled={selected.length===0||loading} style={{ width:"100%", background: selected.length ? "linear-gradient(135deg, #00c48c, #00875f)" : "#111", border: "none", borderRadius:14, padding:"16px 24px", fontSize:14, fontWeight:700, color: selected.length ? "#fff" : "#333", cursor: selected.length ? "pointer" : "default", fontFamily:"'Syne', sans-serif", letterSpacing:0.5, transition:"all 0.25s", boxShadow: selected.length ? "0 4px 20px #00c48c20" : "none", display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}>
              {loading ? (
                <><span style={{ width:16, height:16, border:"2px solid #fff4", borderTopColor:"#fff", borderRadius:"50%", display:"inline-block", animation:"spin 0.7s linear infinite" }} /> Analysing combination...</>
              ) : (
                <>{selected.length > 0 ? `Analyse ${selected.length} Medicine${selected.length>1?"s":""}` : "Select medicines to analyse"} {selected.length > 0 && "→"}</>
              )}
            </button>

            {selected.length >= 2 && !loading && (
              <p style={{ textAlign:"center", fontSize:11, color:"#333", marginTop:12, fontFamily:"'DM Mono', monospace" }}>Checking interactions, ingredients & manufacturer safety</p>
            )}
          </div>
        )}

        {/* ════════════════════ RESULT PAGE ════════════════════ */}
        {page === "result" && result && (
          <div style={{ animation:"slideUp 0.4s ease" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:24 }}>
              <button onClick={() => { setPage("check"); setSelected([]); setResult(null); }} style={{ background:"#111", border:"1px solid #1e1e1e", borderRadius:8, padding:"6px 12px", fontSize:11, color:"#666", cursor:"pointer", fontFamily:"'DM Mono', monospace" }}>← New Check</button>
              <SeverityBadge level={result.severity} />
            </div>

            {/* Hero Result */}
            <div style={{ background: SEV_CONFIG[result.severity]?.bg || "#0a0a0a", border:`1px solid ${SEV_CONFIG[result.severity]?.accent}20`, borderRadius:20, padding:24, marginBottom:20, display:"flex", gap:20, alignItems:"center", flexWrap:"wrap" }}>
              <ScoreArc score={result.score} severity={result.severity} />
              <div style={{ flex:1, minWidth:200 }}>
                <div style={{ fontSize:11, color:"#555", fontFamily:"'DM Mono', monospace", letterSpacing:2, marginBottom:8 }}>VERDICT</div>
                <div style={{ fontFamily:"'Syne', sans-serif", fontSize:"clamp(18px,3vw,26px)", fontWeight:800, color:"#fff", lineHeight:1.1, marginBottom:8 }}>
                  {result.verdict.icon} {result.verdict.v}
                </div>
                <div style={{ fontSize:12, color:"#777", lineHeight:1.6 }}>
                  {result.rules.length === 0 ? "No safety rules triggered for this combination." : `${result.rules.length} safety issue${result.rules.length>1?"s":""} detected.`}
                </div>
                <div style={{ marginTop:12 }}>
                  <PcmBar pcm={result.pcm} />
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:20 }}>
              {[
                { label:"Total Ingredients", val: result.totalIngs },
                { label:"Complexity", val: result.complexity },
                { label:"Rules Triggered", val: result.rules.length },
              ].map(stat => (
                <div key={stat.label} style={{ background:"#0d0d0d", border:"1px solid #1a1a1a", borderRadius:12, padding:"14px 16px", textAlign:"center" }}>
                  <div style={{ fontFamily:"'Syne', sans-serif", fontSize:22, fontWeight:800, color:"#fff", marginBottom:4 }}>
                    {typeof stat.val === "number" ? <Counter to={stat.val} /> : stat.val}
                  </div>
                  <div style={{ fontSize:10, color:"#555", fontFamily:"'DM Mono', monospace", letterSpacing:1 }}>{stat.label.toUpperCase()}</div>
                </div>
              ))}
            </div>

            {/* Rules */}
            {result.rules.length > 0 && (
              <div style={{ marginBottom:20 }}>
                <div style={{ fontSize:10, color:"#333", fontFamily:"'DM Mono', monospace", letterSpacing:2, marginBottom:12 }}>SAFETY RULES TRIGGERED</div>
                {result.rules.map(r => <RuleCard key={r.id} rule={r} />)}
              </div>
            )}

            {/* Drug breakdown */}
            <div style={{ marginBottom:20 }}>
              <div style={{ fontSize:10, color:"#333", fontFamily:"'DM Mono', monospace", letterSpacing:2, marginBottom:12 }}>MEDICINE BREAKDOWN</div>
              {result.resolved.map(drug => <DrugCard key={drug.name} drug={drug} />)}
              {result.unresolved.length > 0 && (
                <div style={{ background:"#1a0f00", border:"1px solid #ff8c0025", borderRadius:10, padding:"12px 14px" }}>
                  <div style={{ fontSize:11, color:"#ff8c00", fontFamily:"'DM Mono', monospace" }}>⚠ Not found in database: {result.unresolved.join(", ")}</div>
                  <div style={{ fontSize:11, color:"#555", marginTop:4 }}>Verify spelling or add to the drug database.</div>
                </div>
              )}
            </div>

            {/* AI explanation placeholder */}
            <div style={{ background:"linear-gradient(135deg, #0a1a14, #0a1020)", border:"1px solid #00c48c20", borderRadius:14, padding:20, marginBottom:20 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
                <div style={{ fontSize:10, color:"#00c48c80", fontFamily:"'DM Mono', monospace", letterSpacing:2 }}>AI EXPLANATION</div>
                <span style={{ fontSize:9, color:"#333", fontFamily:"'DM Mono', monospace", background:"#111", border:"1px solid #1e1e1e", padding:"2px 8px", borderRadius:6, letterSpacing:1 }}>PRO PLAN</span>
              </div>
              <p style={{ margin:0, fontSize:12, color:"#555", lineHeight:1.7, fontStyle:"italic" }}>
                Upgrade to PRO to get a plain-English AI explanation of this result — written like a pharmacist is explaining it to you personally, including what each medicine does, why the combination may be risky, and what you should do next.
              </p>
              <button style={{ marginTop:14, background:"linear-gradient(135deg,#00c48c20,#00875f15)", border:"1px solid #00c48c40", borderRadius:8, padding:"8px 16px", fontSize:11, color:"#00c48c", cursor:"pointer", fontFamily:"'DM Mono', monospace", letterSpacing:1 }}>
                UPGRADE TO PRO →
              </button>
            </div>

            <button onClick={() => { setPage("check"); setSelected([]); setResult(null); }} style={{ width:"100%", background:"#0d0d0d", border:"1px solid #1e1e1e", borderRadius:12, padding:"13px 24px", fontSize:13, color:"#666", cursor:"pointer", fontFamily:"'DM Mono', monospace", letterSpacing:1 }}>
              ← RUN ANOTHER CHECK
            </button>
          </div>
        )}

        {/* ════════════════════ HISTORY PAGE ════════════════════ */}
        {page === "history" && (
          <div style={{ animation:"slideUp 0.4s ease" }}>
            <div style={{ marginBottom:28 }}>
              <div style={{ fontSize:11, color:"#333", fontFamily:"'DM Mono', monospace", letterSpacing:3, marginBottom:8 }}>CHECK HISTORY</div>
              <h2 style={{ fontFamily:"'Syne', sans-serif", fontWeight:800, fontSize:28, margin:0, color:"#fff" }}>Past Analyses</h2>
            </div>
            {history.length === 0 ? (
              <div style={{ textAlign:"center", padding:"60px 0", color:"#333" }}>
                <div style={{ fontSize:40, marginBottom:16 }}>📋</div>
                <div style={{ fontFamily:"'DM Mono', monospace", fontSize:13, letterSpacing:1 }}>NO CHECKS YET</div>
                <div style={{ fontSize:12, color:"#2a2a2a", marginTop:8 }}>Run your first safety check</div>
                <button onClick={() => setPage("check")} style={{ marginTop:20, background:"#111", border:"1px solid #1e1e1e", borderRadius:8, padding:"8px 20px", fontSize:11, color:"#555", cursor:"pointer", fontFamily:"'DM Mono', monospace" }}>Go to Check →</button>
              </div>
            ) : (
              <>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:24 }}>
                  {[
                    { label:"Total Checks", val: history.length },
                    { label:"High Risk", val: history.filter(h=>["DANGEROUS","EMERGENCY"].includes(h.severity)).length },
                    { label:"Safe Checks", val: history.filter(h=>h.severity==="SAFE").length },
                  ].map(s => (
                    <div key={s.label} style={{ background:"#0d0d0d", border:"1px solid #1a1a1a", borderRadius:12, padding:"14px", textAlign:"center" }}>
                      <div style={{ fontFamily:"'Syne', sans-serif", fontSize:24, fontWeight:800, color:"#fff" }}>{s.val}</div>
                      <div style={{ fontSize:10, color:"#444", fontFamily:"'DM Mono', monospace", letterSpacing:1, marginTop:4 }}>{s.label.toUpperCase()}</div>
                    </div>
                  ))}
                </div>
                {history.map((item, i) => (
                  <HistoryItem key={i} item={item} onClick={() => { setResult(item.result); setPage("result"); }} />
                ))}
              </>
            )}
          </div>
        )}

        {/* ════════════════════ DRUGS PAGE ════════════════════ */}
        {page === "drugs" && (
          <div style={{ animation:"slideUp 0.4s ease" }}>
            <div style={{ marginBottom:24 }}>
              <div style={{ fontSize:11, color:"#333", fontFamily:"'DM Mono', monospace", letterSpacing:3, marginBottom:8 }}>DRUG DATABASE</div>
              <h2 style={{ fontFamily:"'Syne', sans-serif", fontWeight:800, fontSize:28, margin:0, color:"#fff" }}>{Object.keys(DRUG_DB).length} Medicines</h2>
            </div>

            {/* Search */}
            <input value={drugSearch} onChange={e => setDrugSearch(e.target.value)} placeholder="Search by name, ingredient, or manufacturer..." style={{ width:"100%", background:"#0d0d0d", border:"1px solid #1e1e1e", borderRadius:10, padding:"12px 16px", fontSize:13, color:"#ddd", outline:"none", fontFamily:"'DM Sans', sans-serif", marginBottom:14 }} />

            {/* Category Filter */}
            <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:20 }}>
              <button onClick={() => setCatFilter("ALL")} style={{ background: catFilter==="ALL" ? "#fff" : "#0d0d0d", color: catFilter==="ALL" ? "#000" : "#555", border: "1px solid #1e1e1e", borderRadius:8, padding:"5px 12px", fontSize:10, cursor:"pointer", fontFamily:"'DM Mono', monospace", letterSpacing:0.5 }}>ALL ({Object.keys(DRUG_DB).length})</button>
              {Object.entries(CAT_META).map(([cat, meta]) => catCounts[cat] ? (
                <button key={cat} onClick={() => setCatFilter(cat)} style={{ background: catFilter===cat ? `${meta.color}20` : "#0d0d0d", color: catFilter===cat ? meta.color : "#555", border: `1px solid ${catFilter===cat ? meta.color+"40" : "#1e1e1e"}`, borderRadius:8, padding:"5px 12px", fontSize:10, cursor:"pointer", fontFamily:"'DM Mono', monospace", letterSpacing:0.5 }}>
                  {meta.label} ({catCounts[cat]})
                </button>
              ) : null)}
            </div>

            {/* Drug Grid */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:10 }}>
              {filteredDrugs.map(([name, info]) => {
                const col = CAT_META[info.category]?.color || "#b0b0b0";
                return (
                  <div key={name} style={{ background:"#0d0d0d", border:"1px solid #1a1a1a", borderRadius:12, padding:14, position:"relative", overflow:"hidden" }}>
                    <div style={{ position:"absolute", top:-10, right:-10, width:60, height:60, background:`${col}08`, borderRadius:"50%" }} />
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
                      <span style={{ fontSize:13, fontWeight:700, color:"#fff", fontFamily:"'Syne', sans-serif" }}>{name}</span>
                      <span style={{ background:`${col}20`, color:col, padding:"2px 6px", borderRadius:6, fontSize:9, fontFamily:"'DM Mono', monospace", letterSpacing:0.5 }}>{CAT_META[info.category]?.label}</span>
                    </div>
                    <div style={{ fontSize:10, color:"#555", fontFamily:"'DM Mono', monospace", marginBottom:6 }}>{info.genericName}</div>
                    <div style={{ fontSize:10, color:"#444", fontFamily:"'DM Sans', sans-serif", marginBottom:8 }}>🏭 {info.manufacturer}</div>
                    <div style={{ display:"flex", flexWrap:"wrap", gap:3 }}>
                      {info.ingredients.map((ing, i) => (
                        <span key={i} style={{ background:"#161616", border:"1px solid #222", borderRadius:5, padding:"2px 6px", fontSize:9, color:"#777", fontFamily:"'DM Mono', monospace" }}>
                          {ing.name}{ing.amountMg ? ` ${ing.amountMg}mg` : ""}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ════════════════════ ABOUT PAGE ════════════════════ */}
        {page === "about" && (
          <div style={{ animation:"slideUp 0.4s ease" }}>
            <div style={{ marginBottom:32 }}>
              <div style={{ fontSize:11, color:"#333", fontFamily:"'DM Mono', monospace", letterSpacing:3, marginBottom:10 }}>ABOUT DOSETIX</div>
              <h2 style={{ fontFamily:"'Syne', sans-serif", fontWeight:800, fontSize:32, margin:0, color:"#fff", lineHeight:1.1 }}>Intelligent OTC<br/>Drug Safety.</h2>
            </div>

            {/* Safety Rules */}
            <div style={{ marginBottom:28 }}>
              <div style={{ fontSize:10, color:"#333", fontFamily:"'DM Mono', monospace", letterSpacing:2, marginBottom:16 }}>6 SAFETY RULES</div>
              {[
                { id:"R1", name:"Duplicate Ingredient", desc:"Detects when two or more medicines contain the same active ingredient — the most common cause of accidental overdose.", pts:"+50", color:"#ff4444" },
                { id:"R2", name:"NSAID Stacking", desc:"Flags combinations of multiple NSAIDs (ibuprofen, diclofenac, aspirin etc.) which increase GI bleeding and kidney damage risk.", pts:"+25", color:"#ff8c00" },
                { id:"R3", name:"Antibiotic Overlap", desc:"Warns when multiple antibiotics are combined, which can cause resistance and dangerous gut flora disruption.", pts:"+20", color:"#ff8c00" },
                { id:"R4", name:"NSAID + Antacid", desc:"Notes when an NSAID is paired with an antacid/PPI, which is sometimes intentional but requires monitoring.", pts:"+10", color:"#f5a623" },
                { id:"R5", name:"Hidden PCM in Cold Meds", desc:"Cold and flu medicines often contain hidden Paracetamol. Rule 1 catches this automatically.", pts:"via R1", color:"#4ecdc4" },
                { id:"R6", name:"Sedating Antihistamine Stack", desc:"Identifies multiple sedating antihistamines taken together, which causes excessive drowsiness.", pts:"+15", color:"#ff8c00" },
              ].map(r => (
                <div key={r.id} style={{ display:"flex", gap:14, marginBottom:12, background:"#0d0d0d", border:"1px solid #1a1a1a", borderRadius:12, padding:14 }}>
                  <div style={{ width:36, height:36, borderRadius:8, background:`${r.color}15`, border:`1px solid ${r.color}30`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, color:r.color, fontFamily:"'DM Mono', monospace", fontWeight:700, flexShrink:0 }}>{r.id}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", justifyContent:"space-between" }}>
                      <span style={{ fontSize:13, color:"#ddd", fontFamily:"'Syne', sans-serif", fontWeight:600 }}>{r.name}</span>
                      <span style={{ fontSize:11, color:r.color, fontFamily:"'DM Mono', monospace" }}>{r.pts}</span>
                    </div>
                    <p style={{ margin:"4px 0 0", fontSize:11, color:"#555", lineHeight:1.6 }}>{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Score legend */}
            <div style={{ marginBottom:28 }}>
              <div style={{ fontSize:10, color:"#333", fontFamily:"'DM Mono', monospace", letterSpacing:2, marginBottom:14 }}>RISK SCORE LEGEND</div>
              <div style={{ display:"grid", gap:6 }}>
                {[["0–20","SAFE","#00c48c","✅ Safe to take"],["21–50","MILD","#f5a623","🟡 Take with caution"],["51–75","CAUTION","#ff8c00","🟠 Consult pharmacist"],["76–100","DANGEROUS","#ff4444","🔴 Do not take"],["≥75 or PCM>4g","EMERGENCY","#ff2d2d","🚨 Seek medical help"]].map(([range, sev, col, msg]) => (
                  <div key={sev} style={{ display:"flex", gap:12, alignItems:"center", background:"#0d0d0d", border:"1px solid #1a1a1a", borderRadius:10, padding:"10px 14px" }}>
                    <span style={{ fontSize:10, color:"#444", fontFamily:"'DM Mono', monospace", width:90 }}>{range}</span>
                    <span style={{ background:`${col}20`, color:col, padding:"2px 8px", borderRadius:8, fontSize:10, fontFamily:"'DM Mono', monospace", letterSpacing:1, fontWeight:700 }}>{sev}</span>
                    <span style={{ fontSize:11, color:"#666" }}>{msg}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Plans */}
            <div>
              <div style={{ fontSize:10, color:"#333", fontFamily:"'DM Mono', monospace", letterSpacing:2, marginBottom:14 }}>PLANS</div>
              <div style={{ marginBottom:14, display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ background:"#0d0d0d", border:"1px solid #1e1e1e", borderRadius:8, padding:"6px 12px", display:"flex", alignItems:"center", gap:6 }}>
                  <span style={{ width:7, height:7, borderRadius:"50%", background:"#00c48c", display:"inline-block" }} />
                  <span style={{ fontSize:11, color:"#888", fontFamily:"'DM Mono', monospace" }}>Current plan: </span>
                  <span style={{ fontSize:11, color:"#00c48c", fontFamily:"'DM Mono', monospace", fontWeight:700 }}>{activePlan}</span>
                </div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
                {PLANS.map(plan => {
                  const isCurrent = activePlan === plan.name;
                  return (
                    <div key={plan.name} style={{ background:"#0d0d0d", border:`1px solid ${isCurrent ? plan.color+"60" : plan.color+"25"}`, borderRadius:14, padding:16, position:"relative", overflow:"hidden" }}>
                      {isCurrent && (
                        <div style={{ position:"absolute", top:0, right:0, background:plan.color, fontSize:8, color:"#000", fontFamily:"'DM Mono', monospace", fontWeight:700, padding:"3px 8px", borderRadius:"0 14px 0 8px", letterSpacing:0.5 }}>ACTIVE</div>
                      )}
                      <div style={{ fontFamily:"'Syne', sans-serif", fontWeight:800, fontSize:16, color:"#fff", marginBottom:2 }}>{plan.name}</div>
                      <div style={{ color:plan.color, fontFamily:"'DM Mono', monospace", fontSize:13, marginBottom:10, fontWeight:700 }}>
                        {plan.price}<span style={{ fontSize:10, color:"#444" }}>{plan.period}</span>
                      </div>
                      {plan.features.map(f => (
                        <div key={f} style={{ fontSize:10, color:"#555", fontFamily:"'DM Sans', sans-serif", marginBottom:4, display:"flex", gap:5 }}>
                          <span style={{ color:plan.color }}>·</span>{f}
                        </div>
                      ))}
                      {!isCurrent && plan.priceNum > 0 && (
                        <button onClick={() => setPayModal(plan)}
                          style={{ marginTop:12, width:"100%", background:plan.color, border:"none", borderRadius:8, padding:"8px 0", fontSize:11, fontWeight:700,
                            color: plan.name==="Pro" ? "#000" : "#fff", cursor:"pointer", fontFamily:"'DM Mono', monospace", letterSpacing:0.5 }}>
                          Upgrade →
                        </button>
                      )}
                      {isCurrent && plan.priceNum > 0 && (
                        <div style={{ marginTop:12, textAlign:"center", fontSize:10, color:plan.color+"99", fontFamily:"'DM Mono', monospace" }}>✓ Active</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ marginTop:28, padding:16, background:"#0d0d0d", borderRadius:12, border:"1px solid #1a1a1a" }}>
              <p style={{ margin:0, fontSize:11, color:"#333", lineHeight:1.7, fontFamily:"'DM Sans', sans-serif" }}>
                <strong style={{ color:"#555" }}>Disclaimer:</strong> Dosetix provides safety analysis for informational purposes only. It does not constitute medical advice. Always consult a qualified pharmacist or doctor before taking any medicine, especially in combination.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ════════════════════ PAYMENT MODAL ════════════════════ */}
      {payModal && (
        <PaymentModal
          plan={payModal}
          onClose={() => setPayModal(null)}
          onSuccess={(plan) => { setActivePlan(plan.name); setPayModal(null); }}
        />
      )}

      {/* Bottom navigation for mobile feel */}
      <div style={{ position:"fixed", bottom:0, left:0, right:0, background:"#060606ee", backdropFilter:"blur(20px)", borderTop:"1px solid #141414", display:"flex", justifyContent:"space-around", padding:"10px 0 calc(10px + env(safe-area-inset-bottom))", zIndex:99 }}>
        {[["check","⚕","Check"],["history","📋","History"],["drugs","💊","Drugs"],["about","ℹ","About"]].map(([id, icon, label]) => (
          <button key={id} onClick={() => nav(id)} style={{ background:"none", border:"none", color: page===id ? "#00c48c" : "#444", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:3, padding:"4px 16px", fontSize:10, fontFamily:"'DM Mono', monospace", letterSpacing:0.5, transition:"color 0.15s" }}>
            <span style={{ fontSize:18 }}>{icon}</span>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}