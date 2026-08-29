export const PHONE = '917977411434';
export const DISPLAY_PHONE = '+91 79774 11434';
export const EMAIL = 'skyconinfra9@gmail.com';
export const ADDRESS = 'Shop No. B8, Sun Srishti Complex, Saki Vihar Rd, Opp. Gurukripa Hotel, Chandivali, Powai, Mumbai - 400 072.';
export const INSTAGRAM = 'https://instagram.com/skycon_infrax';

export const partners = [
  ['asian-paints.png','Asian Paints'],['berger.png','Berger Paints'],['nerolac.png','Nerolac'],
  ['pidilite.png','Pidilite'],['fosroc.png','Fosroc'],['birla-opus.png','Birla Opus Paints'],
  ['dulux.png','Dulux'],['sunanda.png','Sunanda'],['sika.png','Sika'],['dr-fixit.png','Dr. Fixit'],
] as const;

export const certificates = [
  ['supranav-authorized-applicator.png','Supranav / Protege','Authorized Applicator Certificate'],
  ['mcon-rasayan-authorized-applicator.png','MCON Rasayan India Ltd.','Authorized Applicator / Silver Recognition'],
  ['sunanda-approved-applicator.png','Sunanda Specialty Coatings','Approved Applicator Certificate'],
  ['dr-fixit-training-certificate.png','Dr. Fixit / Pidilite','Secondary Training Programme'],
  ['nerolac-applicator-certificate.png','Kansai Nerolac Paints','Approved Applicator Certificate'],
  ['dulux-akzonobel-certificate.png','Dulux / AkzoNobel','Applicator Letter'],
  ['birla-opus-certificate.png','Birla Opus Paints','Recommendation / Applicator Certificate'],
  ['pidilite-certificate.png','Pidilite','Certificate / Applicator Credential'],
] as const;

export const projects = [
 ['Nandkumar CHSL, Vile Parle (E)','G+9','₹35 Lakh','Ongoing'],
 ['Takshila 12, Andheri (E)','G+3, 2 Wings','₹60 Lakh','Ongoing'],
 ['Poonam Pragati, Andheri (E)','G+7, 3 Wings','₹60 Lakh','Ongoing'],
 ['Takshila 30, Andheri (E)','G+3, 2 Wings','₹35 Lakh','6 Months'],
 ['Andheri Hill View, Andheri (E)','G+4, 4 Wings','₹50 Lakh','7 Months'],
 ['Poonam Jewel, Andheri (E)','G+6, 2 Wings','₹35 Lakh','7 Months'],
 ['Chamunda Heritage, Vile Parle (E)','G+7, 3 Wings','₹48 Lakh','6 Months'],
 ['Bindra Daffodil, Andheri (E)','G+6','₹30 Lakh','5 Months'],
 ['Takshila 27 CHS Ltd., Andheri (E)','—','₹45 Lakh','6 Months'],
 ['Galaxy Apartment, Andheri (E)','—','₹90 Lakh','6 Months'],
 ['Shree Bindra Rose CHSL, Andheri (E)','—','₹20 Lakh','4 Months'],
 ['Sai Ashish CHSL, Andheri (E) Ph-1 & 2','—','₹64 Lakh','6 Months'],
 ['Sai Ashish CHSL, Andheri (E), Ph-3','—','₹25 Lakh','3 Months'],
 ['Charkop Industry, Kandivali (W)','—','₹25 Lakh','4 Months'],
 ['Flora CHSL, Khar (W)','—','₹22 Lakh','4 Months'],
 ['Anko Darshan, Kandivali (W)','—','₹20 Lakh','3 Months'],
 ['Parnakuti CHSL, Khar (W)','—','₹9 Lakh','3 Months'],
 ['Gauri Shankar CHSL, Malad (W)','—','₹22 Lakh','4 Months'],
 ['Sai CHSL, NNP, Goregaon (E)','—','₹25 Lakh','4 Months'],
 ['Devanshi CHSL, Malad (W)','—','₹25 Lakh','6 Months'],
 ['Conark Complex, Nalasopara (E)','—','₹25 Lakh','4 Months'],
 ['Om Indraprastha, Virar (E)','—','₹7 Lakh','4 Months'],
 ['Deep Sagar Society, Nalasopara (E)','—','₹13 Lakh','4 Months'],
 ['Takshila 19 CHSL, Andheri (E)','—','₹5 Lakh','1 Month'],
] as const;

export const serviceGroups = [
 {no:'01',title:'Structural Repairs & Rehabilitation',intro:'Engineering-led repair and strengthening for ageing buildings.',items:['RCC column, beam & slab repairs','Structural concrete repairs','Crack repair & treatment','Polymer strengthening','Structural restoration','Plaster & concrete restoration','Damaged RCC member rehabilitation','Spalling concrete treatment']},
 {no:'02',title:'Waterproofing Solutions',intro:'Systematic treatment for terraces, ducts, wet areas and recurring leakage.',items:['Terrace waterproofing','Chemical waterproofing coatings','Leakage treatment','Duct waterproofing & rectification','Expansion joint treatment','IPS waterproofing','Terrace surface restoration','Wet-area waterproofing']},
 {no:'03',title:'External & Internal Repairs',intro:'Civil restoration from external plaster and chajjas to internal repairs.',items:['External plaster repairs','Internal plaster restoration','Chajja repairs','Duct rectification','Internal flat repairs','Crack filling & treatment','Damaged surface restoration','Civil repair & finishing works']},
 {no:'04',title:'Painting & Finishing',intro:'Complete exterior and interior finishing with proper preparation.',items:['External building painting','Internal painting','Staircase painting','Parking area painting','Compound wall painting','MS grill painting','Texture application','Surface preparation & primer','Protective coating systems','Final finishing & touch-up']},
 {no:'05',title:'Civil & Plumbing Works',intro:'Civil and plumbing support to complete a building restoration programme.',items:['Fresh water line plumbing','UPVC plumbing','Plumbing line replacement','Tile fixing','IPS works','Civil restoration','Duct modification & rectification','General civil repair works']},
] as const;

export const process = [
 ['01','Inspect','Detailed inspection to understand the existing condition.'],
 ['02','Assess','Technical assessment to identify root causes and defects.'],
 ['03','Repair','Right treatment with suitable materials and methodology.'],
 ['04','Protect','Quality execution to ensure strength and durability.'],
 ['05','Finish','Final inspection, finishing and rectification.'],
] as const;

export const actualPhotos = Array.from({length:14},(_,i)=>`/images/project-photos/actual-${String(i+1).padStart(2,'0')}.jpeg`);
