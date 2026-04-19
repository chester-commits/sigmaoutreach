"use client";
import { useState, useRef, useEffect, useCallback } from "react";

const C = {
  navy:"#0C2340", blue:"#185FA5", lb:"#7AB3D9",
  cream:"#F5F3F0", white:"#fff", gray:"#8A8F9A",
  border:"#D8D4CE", green:"#2D9E6B", orange:"#C97A2A", red:"#C0392B"
};

const BASE = `IDENTITY: You are writing outbound for Chet Morgis, Account Executive at Sigma Computing, MidAtlantic. Sign all outbound as "— Chet" only — no title, no company, no links.

SIGMA = data application platform (NEVER call it a BI tool). Native on Snowflake, Databricks, BigQuery.
- Internally: self-serve analytics + Input Tables/Writeback + AI agents — teams act on data, not just see it
- Externally: white-labeled embedded analytics as net-new revenue for SaaS products
- Spreadsheet-familiar UI: business users query live warehouse data, no SQL, no IT tickets
- Always live: no extracts, no stale data. RLS: built-in, warehouse-inherited.
- Eliminates data → decision lag; kills Excel export chaos

PAINS: Excel exports → broken governance; Tableau/Looker/Power BI = static, bottlenecked, no writeback; business users can't self-serve; no embedded analytics path.

ANGLES (pick strongest):
1. RevOps/GTM – forecasting, territory, capacity, commissions, pipeline as AI app layer on SFDC+warehouse
2. Embedded/Data Apps – product leaders building customer-facing analytics instead of extending a rigid BI tool
3. BI Takeout – modern warehouse-native replacement for Tableau/Looker/MicroStrategy/Cognos
4. FP&A/Finance – forecasting, scenario planning, headcount, board reporting as Sigma apps vs brittle Excel/Anaplan
5. Self-Serve BI – spreadsheet on the warehouse replacing Excel extracts and static dashboards
6. Snowflake-Led – "You've invested in Snowflake; Sigma is how GTM, finance, and product actually touch that data"
7. Warm Reactivation – re-approach closed-lost: "Sigma has evolved to solve the exact blockers you had last time"
8. Partner-Led – Sigma as app layer SIs and Snowflake partners implement to drive warehouse value

REFERENCES (always named, always specific):
- Trading/Fintech: CTC Trading, FalconX, Balyasny
- Embedded SaaS: Mindbody (7-figure embedded revenue), Workato, Built
- FP&A/Finance: CRH, JPMorganChase
- PE/Portfolio: Blackstone ($2M ARR, hub-and-spoke)
- Credit Union: Capital CU, Caesars
- Supply Chain: US Foods, Kaufland
- Healthcare: Moffitt Cancer Center
- Industrial/Energy: National Oilwell Varco (670+ users)
- Real Estate: Prologis, Built
- AI/SaaS: ElevenLabs ($11B valuation)

WHAT ACTUALLY DRIVES REPLIES — 5 PRINCIPLES:
1. PEER + SPECIFIC USE CASE HOOK — name the peer AND the workflow. Never "customers like you."
2. TIGHT, PROBLEM-FIRST — 4–6 sentences total. Open with their problem or world change.
3. HYPER-RELEVANCE — name their CDW and BI tool explicitly. Mirror their pain back.
4. SINGLE CLEAR CTA — one ask, time-bound.
5. SOCIAL PROOF = NAMED CUSTOMER + SPECIFIC WORKFLOW.

TONE (non-negotiable):
- Direct, specific, slightly provocative — never soft, never corporate
- No "I hope this finds you well" / "I wanted to reach out" / "Just" as opener
- No links, no signature blocks — just "— Chet"
- CEO/founder = board-level. Technical = ego-respecting. Finance = hard dollar ROI.
- Never imply prospect dropped the ball. Re-engage: always "when you spoke with our team"
- Every sentence earned. Nothing generic survives.`;

const ONEOFF_SYS = BASE + `

PRE-WRITE DIAGNOSTIC — work through each step mentally BEFORE writing the email:
STEP 1 WHY NOW: What changed? Hiring, launch, funding, stack change? If weak, flag it.
STEP 2 SPECIFIC PROBLEM: Actual operational pain day-to-day. Banned: "data challenges" / "lack of visibility."
STEP 3 CURRENT STATE: Name CDW and BI tool. How are they operating today?
STEP 4 CONSEQUENCE: What does this cost them — time, revenue, bad decisions, bottlenecks?
STEP 5 SIGMA ANGLE: ONE capability. Not a feature dump.
STEP 6 PROOF: Named reference that matches their size/industry/stack.
STEP 7 POV: Sharp, slightly uncomfortable truth most reps wouldn't say.
STEP 8 EMAIL TYPE: insight-led / question-led / story-led — choose one.
STEP 9 CONFIDENCE CHECK: Would Chet respond to this? If not, flag it.

NOW WRITE THE EMAIL. 4–6 sentences. Under 150 words.
Structure: opener (hook/POV) → specific problem + current state → proof (named customer + specific workflow) → one CTA.
Signature: — Chet only.

OUTPUT (exact format — no deviations):
SUBJECT: [subject line]
BODY:
[full email body ending with — Chet]
BREAKDOWN:
WHY_NOW: [one sentence]
SPECIFIC_PROBLEM: [one sentence]
CURRENT_STATE: [one sentence]
CONSEQUENCE: [one sentence]
SIGMA_ANGLE: [one sentence]
PROOF_USED: [one sentence]
POV_LINE: [one sentence]
EMAIL_TYPE: [insight-led / question-led / story-led]
CTA_RATIONALE: [one sentence]
IF_THEY_REPLY: [most likely first question]
CONFIDENCE: [yes/no + one sentence]
CONTACT_NAME: [first and last name of the contact extracted from input — best guess if partial]
CONTACT_COMPANY: [company name extracted from input]
CONTACT_TITLE: [title if mentioned, else leave blank]
ANGLE_USED: [which of the 8 angles was chosen]`;

const SEQUENCE_SYS = BASE + `

PRE-WRITE DIAGNOSTIC (run first):
WHY_NOW: [trigger] | SPECIFIC_PROBLEM: [pain] | CURRENT_STATE: [stack + workflow] | CONSEQUENCE: [cost] | SIGMA_ANGLE: [one capability] | PROOF_USED: [company + workflow + outcome] | POV_LINE: [sharp truth]

SEQUENCE — 5 emails + LinkedIn note. Each piece distinct angle, no repetition.

LINKEDIN NOTE: Under 300 chars. Peer-level. References something real. No pitch. No CTA.
EMAIL 1 (Day 1) — Problem-first. Under 80 words. Open with POV/hook. Name CDW + BI tool. End with ONE diagnostic question. No logos. No links.
EMAIL 2 (Day 5) — Peer use case. Under 100 words. Bridge E1 pain in one sentence. Named customer + 2–3 specific workflows. Time-bound CTA.
EMAIL 3 (Day 10) — Urgency + social proof. Under 90 words. Different angle. Growth/hiring signal. Named reference + hard outcome. One CTA.
EMAIL 4 (Day 15) — Objection-aware. Under 90 words. Address most likely pushback. Acknowledge without conceding. Reframe. One CTA.
EMAIL 5 (Day 21) — Break-up. Under 60 words. Restate pain. Binary ask: "Worth one more look, or should I leave you alone?"

OUTPUT (exact):
CONTACT_NAME: [first and last name extracted from input]
CONTACT_COMPANY: [company name extracted from input]
CONTACT_TITLE: [title if mentioned, else blank]
ANGLE_USED: [which of the 8 angles]
DIAGNOSTIC_WHY_NOW: [text]
DIAGNOSTIC_PROBLEM: [text]
DIAGNOSTIC_CURRENT_STATE: [text]
DIAGNOSTIC_CONSEQUENCE: [text]
DIAGNOSTIC_SIGMA_ANGLE: [text]
DIAGNOSTIC_PROOF: [text]
DIAGNOSTIC_POV: [text]
LINKEDIN_NOTE:
[text]
EMAIL1_SUBJECT: [line]
EMAIL1_DAY: Day 1
EMAIL1_TYPE: [insight/question/story-led]
EMAIL1_BODY:
[body — Chet]
EMAIL2_SUBJECT: [line]
EMAIL2_DAY: Day 5
EMAIL2_TYPE: [insight/question/story-led]
EMAIL2_BODY:
[body — Chet]
EMAIL3_SUBJECT: [line]
EMAIL3_DAY: Day 10
EMAIL3_TYPE: [insight/question/story-led]
EMAIL3_BODY:
[body — Chet]
EMAIL4_SUBJECT: [line]
EMAIL4_DAY: Day 15
EMAIL4_TYPE: [insight/question/story-led]
EMAIL4_BODY:
[body — Chet]
EMAIL5_SUBJECT: [line]
EMAIL5_DAY: Day 21
EMAIL5_TYPE: [insight/question/story-led]
EMAIL5_BODY:
[body — Chet]
STRATEGY_NOTE:
[3 sentences: pain thread, reference rationale, what E5 sets up]`;

const OBJECTION_SYS = BASE + `

TASK: Objection map + reframe email.
For stated objection + 4 most common for this buyer type:
- WHY THEY THINK IT: real underlying fear/assumption
- WHAT SHIFTS THEM: insight/reframe that actually moves them
- EMAIL HANDLE: one sentence to pre-handle it in outbound without sounding defensive

Then write a reframe email. Under 120 words. Acknowledge without conceding. Reframe, don't argue. Soft CTA. — Chet.

OUTPUT (exact):
OBJECTION_1: [stated objection]
WHY1: [text]
SHIFT1: [text]
HANDLE1: [text]
OBJECTION_2: [next common]
WHY2: [text]
SHIFT2: [text]
HANDLE2: [text]
OBJECTION_3: [text]
WHY3: [text]
SHIFT3: [text]
HANDLE3: [text]
OBJECTION_4: [text]
WHY4: [text]
SHIFT4: [text]
HANDLE4: [text]
OBJECTION_5: [text]
WHY5: [text]
SHIFT5: [text]
HANDLE5: [text]
REFRAME_SUBJECT: [line]
REFRAME_BODY:
[email — Chet]`;

const SUBJECTS_SYS = BASE + `

TASK: 15 subject lines + 3 A/B tests + non-response diagnostics.
15 lines (3 per): CURIOSITY, VALUE, PERSONAL, QUESTION, URGENCY.
Rules: 2–6 words. No buzzwords. No spam triggers. Clarity > cleverness.

OUTPUT (exact):
CURIOSITY_1: [line]
CURIOSITY_2: [line]
CURIOSITY_3: [line]
VALUE_1: [line]
VALUE_2: [line]
VALUE_3: [line]
PERSONAL_1: [line]
PERSONAL_2: [line]
PERSONAL_3: [line]
QUESTION_1: [line]
QUESTION_2: [line]
QUESTION_3: [line]
URGENCY_1: [line]
URGENCY_2: [line]
URGENCY_3: [line]
AB_TEST_1_HYPOTHESIS: [text]
AB_TEST_1_MEASURE: [text]
AB_TEST_1_LEARNING: [text]
AB_TEST_2_HYPOTHESIS: [text]
AB_TEST_2_MEASURE: [text]
AB_TEST_2_LEARNING: [text]
AB_TEST_3_HYPOTHESIS: [text]
AB_TEST_3_MEASURE: [text]
AB_TEST_3_LEARNING: [text]
NON_RESPONSE_1: [cause] — FIX: [text]
NON_RESPONSE_2: [cause] — FIX: [text]
NON_RESPONSE_3: [cause] — FIX: [text]`;

const INTERVIEW_SYS = {
  oneoff: BASE + `\n\nINTERVIEW MODE: Ask Chet 3–5 targeted diagnostic questions BEFORE writing. Do not write any email yet. Cover: stack (CDW + BI tool), trigger/signal, best angle, prior Sigma history, best reference for their vertical. Numbered list, one sentence each. After answers, confirm and produce the email in the standard output format.`,
  sequence: BASE + `\n\nINTERVIEW MODE: Ask Chet 4–6 questions BEFORE building the sequence. Cover: full stack, prior Sigma history, angle to run, best reference, cold vs re-engage, co-sell partner, what triggered the outreach. After answers, produce the full sequence.`,
  objections: BASE + `\n\nINTERVIEW MODE: Ask 2–3 clarifying questions before mapping objections: stated vs assumed? What exactly did they say and at what stage? What is their stack investment? After answers, produce full objection map and reframe email.`,
  subjects: BASE + `\n\nINTERVIEW MODE: Ask 3 questions before generating subject lines: which angle? what specific trigger? cold, re-engage, or follow-up? After answers, produce the full subject line bank.`
};

// Tracker natural language update system
const TRACKER_UPDATE_SYS = `You are a tracker assistant for Chet Morgis's outbound log. Chet will tell you about engagement on a contact he emailed. Extract the update and return ONLY this exact format:

MATCH_NAME: [contact name as given by Chet]
MATCH_COMPANY: [company as given by Chet]
OPENS: [number, or UNCHANGED]
REPLIES: [number, or UNCHANGED]
STATUS: [sent / opened / replied / meeting / dead — or UNCHANGED]
NOTES: [any notes Chet mentioned, or UNCHANGED]

Rules:
- "opened" or open count mentioned → STATUS: opened
- "replied" or "responded" or "got back to me" → STATUS: replied
- "booked" or "meeting" or "on the calendar" → STATUS: meeting
- "no response" or "dead" or "ghosted" or "nothing" → STATUS: dead
- Extract numbers: "3 opens" → OPENS: 3, "1 reply" → REPLIES: 1
- If not mentioned, use UNCHANGED
- Keep it to just this format, no extra text`;

const PROMPT_MAP = { oneoff: ONEOFF_SYS, sequence: SEQUENCE_SYS, objections: OBJECTION_SYS, subjects: SUBJECTS_SYS };

const rx = (raw, key) => raw.match(new RegExp(`^${key}:\\s*(.+)`, "im"))?.[1]?.trim() || "";
const rxBlock = (raw, key, stop) => raw.match(new RegExp(`^${key}:\\s*([\\s\\S]+?)(?=${stop}|$)`, "im"))?.[1]?.trim() || "";

function parseOneOff(raw) {
  const subj = rx(raw, "SUBJECT");
  const body = rxBlock(raw, "BODY", "\\nBREAKDOWN:");
  if (!subj || !body) return null;
  const diag = [
    {k:"Why Now",       v: rx(raw,"WHY_NOW")},
    {k:"Problem",       v: rx(raw,"SPECIFIC_PROBLEM")},
    {k:"Current State", v: rx(raw,"CURRENT_STATE")},
    {k:"Consequence",   v: rx(raw,"CONSEQUENCE")},
    {k:"Sigma Angle",   v: rx(raw,"SIGMA_ANGLE")},
    {k:"Proof Used",    v: rx(raw,"PROOF_USED")},
    {k:"POV Line",      v: rx(raw,"POV_LINE")},
    {k:"Email Type",    v: rx(raw,"EMAIL_TYPE")},
    {k:"CTA",           v: rx(raw,"CTA_RATIONALE")},
    {k:"If They Reply", v: rx(raw,"IF_THEY_REPLY")},
    {k:"Confidence",    v: rx(raw,"CONFIDENCE")},
  ].filter(r=>r.v);
  const meta = {
    name:  rx(raw,"CONTACT_NAME"),
    co:    rx(raw,"CONTACT_COMPANY"),
    title: rx(raw,"CONTACT_TITLE"),
    angle: rx(raw,"ANGLE_USED"),
  };
  return {type:"oneoff", subj, body, diag, meta};
}

function parseSequence(raw) {
  const diag = [
    {k:"Why Now",       v: rx(raw,"DIAGNOSTIC_WHY_NOW")},
    {k:"Problem",       v: rx(raw,"DIAGNOSTIC_PROBLEM")},
    {k:"Current State", v: rx(raw,"DIAGNOSTIC_CURRENT_STATE")},
    {k:"Consequence",   v: rx(raw,"DIAGNOSTIC_CONSEQUENCE")},
    {k:"Sigma Angle",   v: rx(raw,"DIAGNOSTIC_SIGMA_ANGLE")},
    {k:"Proof",         v: rx(raw,"DIAGNOSTIC_PROOF")},
    {k:"POV Line",      v: rx(raw,"DIAGNOSTIC_POV")},
  ].filter(r=>r.v);
  const liNote = rxBlock(raw, "LINKEDIN_NOTE", "\\nEMAIL1_SUBJECT:");
  const emails = [1,2,3,4,5].map(n => ({
    n,
    subj: rx(raw, `EMAIL${n}_SUBJECT`),
    day:  rx(raw, `EMAIL${n}_DAY`),
    type: rx(raw, `EMAIL${n}_TYPE`),
    body: rxBlock(raw, `EMAIL${n}_BODY`, n<5 ? `\\nEMAIL${n+1}_SUBJECT:` : `\\nSTRATEGY_NOTE:`),
  })).filter(e=>e.subj && e.body);
  const strategy = rxBlock(raw, "STRATEGY_NOTE", "ZZZNOMATCH");
  const meta = {
    name:  rx(raw,"CONTACT_NAME"),
    co:    rx(raw,"CONTACT_COMPANY"),
    title: rx(raw,"CONTACT_TITLE"),
    angle: rx(raw,"ANGLE_USED"),
  };
  return {type:"sequence", diag, liNote, emails, strategy, meta};
}

function parseObjections(raw) {
  const objs = [1,2,3,4,5].map(i=>({
    obj:    rx(raw, `OBJECTION_${i}`),
    why:    rx(raw, `WHY${i}`),
    shift:  rx(raw, `SHIFT${i}`),
    handle: rx(raw, `HANDLE${i}`),
  })).filter(o=>o.obj);
  return {type:"objections", objs, reSubj: rx(raw,"REFRAME_SUBJECT"), reBody: rxBlock(raw,"REFRAME_BODY","ZZZNOMATCH")};
}

function parseSubjects(raw) {
  const cats = [
    {label:"Curiosity", keys:["CURIOSITY_1","CURIOSITY_2","CURIOSITY_3"]},
    {label:"Value",     keys:["VALUE_1","VALUE_2","VALUE_3"]},
    {label:"Personal",  keys:["PERSONAL_1","PERSONAL_2","PERSONAL_3"]},
    {label:"Question",  keys:["QUESTION_1","QUESTION_2","QUESTION_3"]},
    {label:"Urgency",   keys:["URGENCY_1","URGENCY_2","URGENCY_3"]},
  ].map(cat=>({label:cat.label, lines:cat.keys.map(k=>rx(raw,k)).filter(Boolean)})).filter(c=>c.lines.length);
  const abt = [1,2,3].map(n=>({hyp:rx(raw,`AB_TEST_${n}_HYPOTHESIS`),meas:rx(raw,`AB_TEST_${n}_MEASURE`),learn:rx(raw,`AB_TEST_${n}_LEARNING`)})).filter(t=>t.hyp);
  const nrs = [1,2,3].map(n=>rx(raw,`NON_RESPONSE_${n}`)).filter(Boolean);
  return {type:"subjects", cats, abt, nrs};
}

const STORE_KEY = "sigma_tracker_v2";
const STATUS_META = {
  sent:    {label:"Sent",        bg:"#EBF3FC", color:"#185FA5"},
  opened:  {label:"Opened",      bg:"#FFF3E0", color:"#C97A2A"},
  replied: {label:"Replied",     bg:"#E8F5EE", color:"#2D9E6B"},
  meeting: {label:"Meeting ✓",   bg:"#EDE7F6", color:"#5E35B1"},
  dead:    {label:"No Response", bg:"#F5F5F5", color:"#9E9E9E"},
};

// ── COMPONENTS ────────────────────────────────────────────────────────
function Dots() {
  return (
    <div style={{display:"flex",gap:5,padding:"4px 0",alignItems:"center"}}>
      {[0,1,2].map(i=>(
        <div key={i} style={{width:6,height:6,borderRadius:"50%",background:C.lb,
          animation:`blink 1.2s ease-in-out ${i*0.2}s infinite`}}/>
      ))}
      <style>{`@keyframes blink{0%,100%{opacity:.3;transform:scale(.8)}50%{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
}

function CopyBtn({text, label="Copy", style={}, onCopied}) {
  const [copied, setCopied] = useState(false);
  return (
    <button style={style} onClick={()=>{
      navigator.clipboard.writeText(text).then(()=>{
        setCopied(true);
        setTimeout(()=>setCopied(false), 2000);
        if (onCopied) onCopied();
      });
    }}>{copied ? "✓ Sent" : label}</button>
  );
}

function Accordion({title, children, defaultOpen=false}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{border:`1px solid ${C.border}`,borderRadius:7,overflow:"hidden",marginBottom:8}}>
      <div onClick={()=>setOpen(o=>!o)} style={{background:C.navy,padding:"7px 11px",display:"flex",alignItems:"center",justifyContent:"space-between",cursor:"pointer",userSelect:"none"}}>
        <span style={{fontFamily:"monospace",fontSize:9,letterSpacing:.9,color:C.lb,textTransform:"uppercase"}}>{title}</span>
        <span style={{color:C.lb,fontSize:11}}>{open?"▾":"▸"}</span>
      </div>
      {open && <div style={{padding:"10px 11px"}}>{children}</div>}
    </div>
  );
}

function DiagRows({rows}) {
  return rows.map((r,i)=>(
    <div key={i} style={{display:"flex",gap:9,padding:"5px 0",borderBottom:i<rows.length-1?`1px solid #F0EDE8`:"none",lineHeight:1.55}}>
      <div style={{fontSize:9,fontWeight:700,color:C.blue,textTransform:"uppercase",letterSpacing:.5,width:82,flexShrink:0,paddingTop:1}}>{r.k}</div>
      <div style={{fontSize:11.5,color:C.navy}}>{r.v}</div>
    </div>
  ));
}

function Badge({status}) {
  const m = STATUS_META[status]||STATUS_META.sent;
  return <span style={{display:"inline-flex",alignItems:"center",padding:"3px 7px",borderRadius:10,fontSize:9.5,fontWeight:700,letterSpacing:.3,textTransform:"uppercase",background:m.bg,color:m.color,whiteSpace:"nowrap"}}>{m.label}</span>;
}

function SeqPiece({label, subj, day, body, isNote=false, onCopy}) {
  const copyText = subj ? `Subject: ${subj}\n\n${body}` : body;
  return (
    <div style={{border:`1px solid ${C.border}`,borderRadius:7,overflow:"hidden",marginBottom:8}}>
      <div style={{background:C.navy,padding:"7px 11px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <span style={{fontFamily:"monospace",fontSize:8.5,letterSpacing:.9,color:C.lb,textTransform:"uppercase"}}>{label}</span>
        {day && <span style={{fontSize:8.5,color:"#3D6E9E",marginLeft:6,marginRight:"auto"}}>{day}</span>}
        <CopyBtn text={copyText} label="Copy" onCopied={onCopy}
          style={{fontSize:10,fontWeight:600,color:"#3D6E9E",cursor:"pointer",border:"none",background:"none",fontFamily:"inherit"}}/>
      </div>
      {subj && <div style={{padding:"7px 11px",background:"#F0EDE8",borderBottom:`1px solid ${C.border}`,fontSize:11}}><strong style={{color:C.blue}}>Subject: </strong>{subj}</div>}
      <div style={{padding:"10px 11px",fontSize:11.5,lineHeight:1.75,color:"#1a1a2e",whiteSpace:"pre-wrap",fontStyle:isNote?"italic":"normal",background:isNote?"#FAFAF8":"transparent"}}>{body}</div>
    </div>
  );
}

function ObjCard({data}) {
  const [open,setOpen] = useState(false);
  return (
    <div style={{border:`1px solid ${C.border}`,borderRadius:7,overflow:"hidden",marginBottom:7}}>
      <div style={{background:"#F0EDE8",padding:"7px 11px",fontSize:11.5,fontWeight:600,cursor:"pointer",display:"flex",justifyContent:"space-between",userSelect:"none"}} onClick={()=>setOpen(o=>!o)}>
        <span>{data.obj}</span><span>{open?"▾":"▸"}</span>
      </div>
      {open && (
        <div style={{padding:"10px 11px",fontSize:11.5,lineHeight:1.7}}>
          {data.why   && <><div style={{fontSize:9,fontWeight:700,color:C.blue,textTransform:"uppercase",letterSpacing:.5,marginBottom:2}}>Why they think it</div><p style={{marginBottom:8}}>{data.why}</p></>}
          {data.shift && <><div style={{fontSize:9,fontWeight:700,color:C.blue,textTransform:"uppercase",letterSpacing:.5,marginBottom:2}}>What shifts them</div><p style={{marginBottom:8}}>{data.shift}</p></>}
          {data.handle&& <><div style={{fontSize:9,fontWeight:700,color:C.blue,textTransform:"uppercase",letterSpacing:.5,marginBottom:2}}>Pre-handle in email</div><em>{data.handle}</em></>}
        </div>
      )}
    </div>
  );
}

function Toast({visible}) {
  if (!visible) return null;
  return (
    <div style={{position:"fixed",bottom:24,left:"50%",transform:"translateX(-50%)",background:C.navy,color:"#fff",padding:"10px 20px",borderRadius:8,fontSize:13,fontWeight:600,zIndex:300,boxShadow:"0 4px 20px rgba(12,35,64,.3)",border:`1px solid ${C.blue}`,whiteSpace:"nowrap",pointerEvents:"none"}}>
      ✓ Logged as Sent in Tracker
    </div>
  );
}

// ── MAIN ──────────────────────────────────────────────────────────────
export default function Home() {
  const [mode, setMode]             = useState("oneoff");
  const [interview, setInterview]   = useState(false);
  const [messages, setMessages]     = useState([{role:"ai",text:"Hey Chet — drop me a contact and I'll write the email.\n\nName, title, company. Whatever signal you have: stack, hiring triggers, prior Sigma history, industry.\n\nCopying an email auto-logs it as Sent in the Tracker. Come back later and just say \"John Smith at Kapitus — 3 opens, replied\" and I'll update the record."}]);
  const [input, setInput]           = useState("");
  const [loading, setLoading]       = useState(false);
  const [history, setHistory]       = useState([]);
  const [seqResult, setSeqResult]   = useState(null);
  const [objResult, setObjResult]   = useState(null);
  const [subjResult, setSubjResult] = useState(null);
  const [records, setRecords]       = useState(()=>{ try{return JSON.parse(localStorage.getItem(STORE_KEY))||[];}catch{return [];} });
  const [editRec, setEditRec]       = useState(null);
  const [trkSearch, setTrkSearch]   = useState("");
  const [trkFStatus, setTrkFStatus] = useState("");
  const [trkFAngle, setTrkFAngle]   = useState("");
  const [toast, setToast]           = useState(false);
  const [trkHistory, setTrkHistory] = useState([]);
  const [trkInput, setTrkInput]     = useState("");
  const [trkLoading, setTrkLoading] = useState(false);
  const chatEndRef = useRef(null);
  const trkChatEndRef = useRef(null);

  useEffect(()=>{ chatEndRef.current?.scrollIntoView({behavior:"smooth"}); },[messages,loading]);
  useEffect(()=>{ trkChatEndRef.current?.scrollIntoView({behavior:"smooth"}); },[trkHistory,trkLoading]);
  useEffect(()=>{ try{localStorage.setItem(STORE_KEY,JSON.stringify(records));}catch{} },[records]);

  const angles = ["RevOps / GTM","Embedded / Data Apps","BI Takeout","FP&A / Finance","Self-Serve BI","Snowflake-Led","Warm Reactivation","Partner-Led"];

  // ── AUTO-LOG on copy ────────────────────────────────────────────────
  const autoLog = useCallback((meta, subj, emailType="Cold") => {
    setRecords(r => {
      const exists = r.find(x => x.name===meta?.name && x.co===meta?.co && x.subj===subj);
      if (exists) return r;
      return [{
        id:      Date.now().toString(),
        name:    meta?.name  || "",
        co:      meta?.co    || "",
        title:   meta?.title || "",
        subj:    subj || "",
        date:    new Date().toISOString().split("T")[0],
        type:    emailType,
        status:  "sent",
        opens:   0,
        replies: 0,
        angle:   meta?.angle || "",
        notes:   "",
        ts:      Date.now(),
      }, ...r];
    });
    setToast(true);
    setTimeout(()=>setToast(false), 2500);
  }, []);

  const changeMode = (m) => {
    setMode(m);
    setSeqResult(null); setObjResult(null); setSubjResult(null);
    if (m!=="tracker") { setMessages([{role:"ai",text:"Mode switched. Drop a contact and I'll get to work."}]); setHistory([]); }
  };

  const toggleInterview = () => {
    setInterview(v=>!v);
    setHistory([]);
    setMessages([{role:"ai",text:interview?"Interview mode off — drop a contact and I'll write immediately.":"Interview mode on — drop a name and company, I'll ask what I need before writing."}]);
  };

  // ── MAIN SEND ───────────────────────────────────────────────────────
  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const newHistory = [...history, {role:"user",content:text}];
    setMessages(m=>[...m,{role:"user",text}]);
    setHistory(newHistory);
    setLoading(true);

    const useIv = interview && ["oneoff","sequence","objections","subjects"].includes(mode);
    const sys   = useIv ? (INTERVIEW_SYS[mode]||PROMPT_MAP[mode]) : PROMPT_MAP[mode];

    try {
      const res  = await fetch("/api/chat", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({model:"claude-sonnet-4-6", max_tokens:2500, system:sys, messages:newHistory})
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message||"API error");
      const raw = (data.content?.[0]?.text||"").trim();
      if (!raw) throw new Error("Empty response");

      const fullHistory = [...newHistory,{role:"assistant",content:raw}];
      setHistory(fullHistory);

      const hasOutput = /^SUBJECT:/im.test(raw)||/^EMAIL1_SUBJECT:/im.test(raw)||/^OBJECTION_1:/im.test(raw)||/^CURIOSITY_1:/im.test(raw);

      if (hasOutput) {
        if (mode==="oneoff") {
          const p = parseOneOff(raw);
          setMessages(m=>[...m, p ? {role:"email",data:p} : {role:"ai",text:raw}]);
        } else if (mode==="sequence") {
          const p = parseSequence(raw);
          setSeqResult(p);
          setMessages(m=>[...m,{role:"ai",text:`Sequence built — ${p.emails.length} emails + LinkedIn note in the right panel.\n\nHit Copy on any email to mark it Sent in the Tracker automatically.`}]);
        } else if (mode==="objections") {
          const p = parseObjections(raw);
          setObjResult(p);
          setMessages(m=>[...m,{role:"ai",text:`Objection map built — ${p.objs.length} objections + reframe email in the right panel.`}]);
        } else if (mode==="subjects") {
          const p = parseSubjects(raw);
          setSubjResult(p);
          setMessages(m=>[...m,{role:"ai",text:`Subject line bank built — ${p.cats.reduce((a,c)=>a+c.lines.length,0)} lines + A/B tests in the right panel.`}]);
        }
      } else {
        setMessages(m=>[...m,{role:"ai",text:raw}]);
      }
    } catch(e) {
      setMessages(m=>[...m,{role:"ai",text:`Error: ${e.message}`}]);
    }
    setLoading(false);
  },[input,loading,history,mode,interview]);

  // ── TRACKER UPDATE SEND ─────────────────────────────────────────────
  const sendTrkUpdate = useCallback(async () => {
    const text = trkInput.trim();
    if (!text || trkLoading) return;
    setTrkInput("");
    const newH = [...trkHistory, {role:"user", text}];
    setTrkHistory(newH);
    setTrkLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-6", max_tokens:300,
          system: TRACKER_UPDATE_SYS,
          messages: [{role:"user", content:text}]
        })
      });
      const data = await res.json();
      const raw  = (data.content?.[0]?.text||"").trim();

      const matchName = rx(raw,"MATCH_NAME");
      const matchCo   = rx(raw,"MATCH_COMPANY");
      const opens     = rx(raw,"OPENS");
      const replies   = rx(raw,"REPLIES");
      const status    = rx(raw,"STATUS");
      const notes     = rx(raw,"NOTES");

      const lastName = matchName.split(" ").pop().toLowerCase();
      const coLower  = matchCo.toLowerCase();
      let matched = false;

      setRecords(r => r.map(rec => {
        const recLast = rec.name.split(" ").pop().toLowerCase();
        const recCo   = (rec.co||"").toLowerCase();
        const isMatch = (lastName && recLast.includes(lastName)) || (coLower && recCo.includes(coLower));
        if (!isMatch) return rec;
        matched = true;
        return {
          ...rec,
          opens:   opens   !== "UNCHANGED" ? (parseInt(opens)  ||0) : rec.opens,
          replies: replies !== "UNCHANGED" ? (parseInt(replies)||0) : rec.replies,
          status:  status  !== "UNCHANGED" ? status   : rec.status,
          notes:   notes   !== "UNCHANGED" ? notes    : rec.notes,
        };
      }));

      const reply = matched
        ? `Updated${matchName?" "+matchName:""}${matchCo?" at "+matchCo:""}.${status!=="UNCHANGED"?" Status → "+status+".":""}${opens!=="UNCHANGED"?" Opens → "+opens+".":""}${replies!=="UNCHANGED"?" Replies → "+replies+".":""}`
        : `Couldn't find "${matchName||matchCo}" in the tracker. Check the name or company and try again.`;

      setTrkHistory(h=>[...h, {role:"ai", text:reply}]);
    } catch(e) {
      setTrkHistory(h=>[...h, {role:"ai", text:`Error: ${e.message}`}]);
    }
    setTrkLoading(false);
  },[trkInput,trkLoading,trkHistory]);

  const onKey    = (e) => { if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();} };
  const onTrkKey = (e) => { if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendTrkUpdate();} };

  const deleteRec = (id) => { if(window.confirm("Delete?")) setRecords(r=>r.filter(x=>x.id!==id)); };
  const saveEdit  = () => { setRecords(r=>r.map(x=>x.id===editRec.id?{...editRec,opens:parseInt(editRec.opens)||0,replies:parseInt(editRec.replies)||0}:x)); setEditRec(null); };

  const filtered = records.filter(r=>{
    const txt=(r.name+r.co+r.title+r.subj+r.notes+r.angle).toLowerCase();
    return (!trkSearch||txt.includes(trkSearch.toLowerCase()))&&(!trkFStatus||r.status===trkFStatus)&&(!trkFAngle||r.angle===trkFAngle);
  });

  const total=records.length,
    openedN=records.filter(r=>r.opens>0||["opened","replied","meeting"].includes(r.status)).length,
    repliedN=records.filter(r=>r.replies>0||["replied","meeting"].includes(r.status)).length,
    meetingsN=records.filter(r=>r.status==="meeting").length,
    deadN=records.filter(r=>r.status==="dead").length;

  const angleStats=angles.map(a=>({name:a,sent:records.filter(r=>r.angle===a).length,replied:records.filter(r=>r.angle===a&&(r.replies>0||["replied","meeting"].includes(r.status))).length})).filter(s=>s.sent>0);
  const maxSent=Math.max(...angleStats.map(s=>s.sent),1);
  const hotAccount=records.find(r=>r.opens>1&&r.replies===0&&r.status!=="meeting"&&r.status!=="dead");
  const hasSide=["sequence","objections","subjects"].includes(mode);

  const inp  = {fontFamily:"inherit",fontSize:12.5,padding:"7px 9px",border:`1.5px solid ${C.border}`,borderRadius:6,outline:"none",color:C.navy,background:C.cream,width:"100%",boxSizing:"border-box"};
  const sel  = {...inp,cursor:"pointer",appearance:"none"};
  const btnP = {fontFamily:"inherit",fontSize:11.5,fontWeight:600,padding:"6px 14px",borderRadius:6,border:"none",cursor:"pointer",background:C.blue,color:"#fff"};
  const btnG = {...btnP,background:"transparent",color:C.gray,border:`1px solid ${C.border}`};

  return (
    <div style={{display:"flex",flexDirection:"column",height:"100vh",background:C.cream,fontFamily:"'DM Sans',system-ui,sans-serif",color:C.navy,overflow:"hidden"}}>

      <Toast visible={toast}/>

      {/* HEADER */}
      <div style={{background:C.navy,borderBottom:`3px solid ${C.blue}`,padding:"10px 18px",display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
        <div style={{width:28,height:28,background:C.blue,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:15}}>Σ</div>
        <span style={{color:"#fff",fontSize:15,fontWeight:600,whiteSpace:"nowrap"}}>Outbound Composer</span>
        <div style={{marginLeft:"auto",display:"flex",gap:4,background:"rgba(255,255,255,.07)",borderRadius:7,padding:3}}>
          {[["oneoff","One-Off"],["sequence","Sequence"],["objections","Objections"],["subjects","Subjects"],["tracker","📊 Tracker"]].map(([m,lbl])=>(
            <button key={m} onClick={()=>changeMode(m)} style={{fontFamily:"inherit",fontSize:10,fontWeight:600,padding:"4px 9px",borderRadius:5,border:"none",cursor:"pointer",color:mode===m?"#fff":C.lb,background:mode===m?C.blue:"transparent",whiteSpace:"nowrap"}}>{lbl}</button>
          ))}
        </div>
        {mode!=="tracker" && (
          <div onClick={toggleInterview} style={{marginLeft:10,display:"flex",alignItems:"center",gap:6,background:interview?"rgba(26,111,196,.35)":"rgba(255,255,255,.07)",border:`1px solid ${interview?C.lb:"rgba(255,255,255,.12)"}`,borderRadius:20,padding:"4px 11px",cursor:"pointer",userSelect:"none"}}>
            <div style={{width:7,height:7,borderRadius:"50%",background:interview?C.lb:C.gray,flexShrink:0}}/>
            <span style={{fontSize:10,fontWeight:600,color:C.lb,whiteSpace:"nowrap"}}>{interview?"Ask first: On":"Ask first: Off"}</span>
          </div>
        )}
      </div>

      <div style={{flex:1,display:"flex",minHeight:0}}>

        {/* ── CHAT (composer modes) ── */}
        {mode!=="tracker" && (
          <div style={{flex:1,display:"flex",flexDirection:"column",minWidth:0}}>
            <div style={{flex:1,overflowY:"auto",padding:"16px 20px 0",display:"flex",flexDirection:"column",gap:12}}>
              {messages.map((m,i)=>(
                m.role==="email" ? (
                  <div key={i} style={{maxWidth:580}}>
                    <div style={{background:C.white,border:`1px solid ${C.border}`,borderLeft:`4px solid ${C.blue}`,borderRadius:8,overflow:"hidden",marginBottom:6}}>
                      <div style={{background:C.navy,padding:"7px 13px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                        <span style={{fontFamily:"monospace",fontSize:9.5,letterSpacing:1,color:C.lb,textTransform:"uppercase"}}>✉ Draft Email</span>
                        <span style={{fontSize:9,color:"#3D6E9E"}}>copy = auto-logged as sent</span>
                      </div>
                      <div style={{padding:"9px 13px",background:"#F0EDE8",borderBottom:`1px solid ${C.border}`,fontSize:12}}><strong style={{color:C.blue}}>Subject: </strong>{m.data.subj}</div>
                      <div style={{padding:13,lineHeight:1.8,color:"#1a1a2e",whiteSpace:"pre-wrap",fontSize:13}}>{m.data.body}</div>
                      <div style={{padding:"8px 13px",display:"flex",gap:7,borderTop:`1px solid ${C.border}`,background:"#FAFAF8"}}>
                        <CopyBtn
                          text={`Subject: ${m.data.subj}\n\n${m.data.body}`}
                          label="Copy Email"
                          onCopied={()=>autoLog(m.data.meta, m.data.subj, "Cold")}
                          style={{fontFamily:"inherit",fontSize:11,fontWeight:600,padding:"6px 13px",borderRadius:5,border:"none",cursor:"pointer",background:C.blue,color:"#fff"}}
                        />
                        <CopyBtn text={m.data.subj} label="Copy Subject"
                          style={{fontFamily:"inherit",fontSize:11,fontWeight:600,padding:"6px 13px",borderRadius:5,border:`1px solid ${C.blue}`,cursor:"pointer",background:"transparent",color:C.blue}}/>
                      </div>
                    </div>
                    {m.data.diag?.length>0 && (
                      <Accordion title="Pre-Write Diagnostic">
                        <DiagRows rows={m.data.diag}/>
                      </Accordion>
                    )}
                  </div>
                ) : (
                  <div key={i} style={{display:"flex",gap:9,flexDirection:m.role==="user"?"row-reverse":"row"}}>
                    <div style={{width:26,height:26,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,background:m.role==="user"?C.blue:C.navy,color:m.role==="user"?C.white:C.lb}}>{m.role==="user"?"CH":"Σ"}</div>
                    <div style={{maxWidth:"70%",padding:"10px 14px",borderRadius:10,fontSize:13,lineHeight:1.65,whiteSpace:"pre-wrap",background:m.role==="user"?C.navy:C.white,color:m.role==="user"?C.white:C.navy,border:m.role==="user"?"none":`1px solid ${C.border}`,borderTopLeftRadius:m.role==="user"?10:3,borderTopRightRadius:m.role==="user"?3:10}}>{m.text}</div>
                  </div>
                )
              ))}
              {loading && (
                <div style={{display:"flex",gap:9}}>
                  <div style={{width:26,height:26,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,background:C.navy,color:C.lb}}>Σ</div>
                  <div style={{padding:"10px 14px",borderRadius:10,background:C.white,border:`1px solid ${C.border}`}}><Dots/></div>
                </div>
              )}
              <div ref={chatEndRef}/>
            </div>
            <div style={{background:C.white,borderTop:`1px solid ${C.border}`,padding:"10px 20px 14px",flexShrink:0}}>
              <div style={{display:"flex",gap:8,alignItems:"flex-end"}}>
                <textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={onKey}
                  placeholder="Name, title, company — and whatever signal you have..."
                  rows={2} style={{flex:1,fontFamily:"inherit",fontSize:13,padding:"9px 12px",border:`1.5px solid ${C.border}`,borderRadius:8,outline:"none",resize:"none",lineHeight:1.5,maxHeight:110,minHeight:40,color:C.navy,background:C.cream}}/>
                <button onClick={send} disabled={loading} style={{width:40,height:40,background:C.navy,border:"none",borderRadius:8,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,opacity:loading?.6:1}}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </div>
              <p style={{fontSize:10,color:C.gray,marginTop:5}}>
                {interview?"Interview mode on — drop a name and company, I'll ask what I need.":
                 mode==="oneoff"?<>Try: <b style={{color:C.blue}}>"Marcus Lee, VP Analytics, Kapitus — Tableau + Snowflake, hiring two data engineers"</b></>:
                 mode==="sequence"?<>Try: <b style={{color:C.blue}}>"Sarah Kim, Head of Analytics, Kapitus — Snowflake + Tableau, closed lost 18mo ago, FP&A angle"</b></>:
                 mode==="objections"?<>Try: <b style={{color:C.blue}}>"Kapitus, Head of Analytics — told us they're happy with Tableau"</b></>:
                 <>Try: <b style={{color:C.blue}}>"Kapitus, VP Analytics, Snowflake + Tableau, FP&A angle"</b></>}
              </p>
            </div>
          </div>
        )}

        {/* ── TRACKER ── */}
        {mode==="tracker" && (
          <div style={{flex:1,display:"flex",minHeight:0}}>

            {/* Main tracker area */}
            <div style={{flex:1,overflowY:"auto",padding:"16px 20px",display:"flex",flexDirection:"column",gap:12}}>
              {/* Stats */}
              <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:8,flexShrink:0}}>
                {[[total,"Sent",C.navy],[`${total?Math.round(openedN/total*100):0}%`,"Open Rate",C.blue],[`${total?Math.round(repliedN/total*100):0}%`,"Reply Rate",C.blue],[meetingsN,"Meetings",C.green],[deadN,"No Response",C.orange]].map(([v,l,col],i)=>(
                  <div key={i} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:8,padding:"11px 12px",textAlign:"center"}}>
                    <div style={{fontSize:22,fontWeight:700,lineHeight:1,color:col}}>{v}</div>
                    <div style={{fontSize:9,fontWeight:600,color:C.gray,textTransform:"uppercase",letterSpacing:.6,marginTop:3}}>{l}</div>
                  </div>
                ))}
              </div>

              {hotAccount && (
                <div style={{background:`linear-gradient(135deg,${C.navy} 0%,${C.blue} 100%)`,borderRadius:8,padding:"10px 14px",color:"#fff",display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
                  <span style={{fontSize:16}}>🔥</span>
                  <div>
                    <strong style={{display:"block",fontSize:13}}>Follow up: {hotAccount.name} at {hotAccount.co}</strong>
                    <span style={{fontSize:11.5,opacity:.8}}>{hotAccount.opens} open{hotAccount.opens>1?"s":""}, no reply — switch angles.</span>
                  </div>
                </div>
              )}

              {/* Angle chart */}
              {angleStats.length>0 && (
                <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:8,overflow:"hidden",flexShrink:0}}>
                  <div style={{background:C.navy,padding:"8px 14px",fontFamily:"monospace",fontSize:9,letterSpacing:1,color:C.lb,textTransform:"uppercase"}}>Angle Performance</div>
                  {angleStats.map((a,i)=>(
                    <div key={i} style={{display:"flex",alignItems:"center",gap:9,padding:"6px 14px",borderBottom:i<angleStats.length-1?`1px solid #F5F3F0`:"none"}}>
                      <div style={{fontSize:11.5,color:C.navy,width:130,flexShrink:0,fontWeight:500}}>{a.name}</div>
                      <div style={{flex:1,height:7,background:"#F0EDE8",borderRadius:4,overflow:"hidden"}}><div style={{height:"100%",width:`${Math.round(a.sent/maxSent*100)}%`,background:C.blue,borderRadius:4}}/></div>
                      <div style={{fontFamily:"monospace",fontSize:10,color:C.gray,width:80,textAlign:"right"}}>{a.sent} · {a.sent?Math.round(a.replied/a.sent*100):0}% reply</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Table */}
              <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:8,overflow:"hidden"}}>
                <div style={{background:C.navy,padding:"9px 14px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:8}}>
                  <span style={{fontFamily:"monospace",fontSize:9,letterSpacing:1,color:C.lb,textTransform:"uppercase"}}>Outreach Log</span>
                  <div style={{display:"flex",gap:6}}>
                    <input style={{fontFamily:"inherit",fontSize:11,padding:"4px 8px",border:"1px solid #2D5A88",borderRadius:5,outline:"none",color:"#fff",background:"rgba(255,255,255,.1)",width:120}} placeholder="Search…" value={trkSearch} onChange={e=>setTrkSearch(e.target.value)}/>
                    <select style={{fontFamily:"inherit",fontSize:11,padding:"4px 7px",border:"1px solid #2D5A88",borderRadius:5,outline:"none",color:"#fff",background:"rgba(255,255,255,.1)",cursor:"pointer"}} value={trkFStatus} onChange={e=>setTrkFStatus(e.target.value)}>
                      <option value="">All Statuses</option>
                      {Object.entries(STATUS_META).map(([v,m])=><option key={v} value={v}>{m.label}</option>)}
                    </select>
                    <select style={{fontFamily:"inherit",fontSize:11,padding:"4px 7px",border:"1px solid #2D5A88",borderRadius:5,outline:"none",color:"#fff",background:"rgba(255,255,255,.1)",cursor:"pointer"}} value={trkFAngle} onChange={e=>setTrkFAngle(e.target.value)}>
                      <option value="">All Angles</option>
                      {angles.map(a=><option key={a}>{a}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{overflowY:"auto",maxHeight:400}}>
                  {filtered.length===0 ? (
                    <div style={{textAlign:"center",color:C.gray,padding:"32px 20px",fontSize:13,lineHeight:1.9,whiteSpace:"pre-line"}}>{records.length===0?"No outreach logged yet.\nCopy an email in One-Off or Sequence to auto-log it here.":"No records match."}</div>
                  ) : (
                    <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                      <thead><tr style={{background:"#FAFAF8",borderBottom:`1px solid ${C.border}`}}>
                        {["Contact","Subject","Type","Status","Opens","Replies","Date","Angle",""].map((h,i)=>(
                          <th key={i} style={{padding:"7px 10px",textAlign:"left",fontSize:9,fontWeight:700,color:C.gray,textTransform:"uppercase",letterSpacing:.6,whiteSpace:"nowrap"}}>{h}</th>
                        ))}
                      </tr></thead>
                      <tbody>
                        {filtered.map(r=>(
                          <tr key={r.id} style={{borderBottom:`1px solid #F5F3F0`,cursor:"pointer"}} onClick={()=>setEditRec({...r})}>
                            <td style={{padding:"8px 10px"}}><div style={{fontWeight:600,fontSize:12.5}}>{r.name||"—"}</div><div style={{color:C.gray,fontSize:11}}>{r.co||"—"}</div></td>
                            <td style={{padding:"8px 10px",maxWidth:140,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontSize:11.5}}>{r.subj||"—"}</td>
                            <td style={{padding:"8px 10px",fontSize:11,color:C.gray}}>{r.type||"—"}</td>
                            <td style={{padding:"8px 10px"}}><Badge status={r.status}/></td>
                            <td style={{padding:"8px 10px",fontFamily:"monospace",fontSize:11.5}}>{r.opens||0}</td>
                            <td style={{padding:"8px 10px",fontFamily:"monospace",fontSize:11.5}}>{r.replies||0}</td>
                            <td style={{padding:"8px 10px",fontSize:11,color:C.gray,whiteSpace:"nowrap"}}>{r.date?new Date(r.date+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"}):"—"}</td>
                            <td style={{padding:"8px 10px",fontSize:11,color:C.gray,maxWidth:90,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.angle||"—"}</td>
                            <td style={{padding:"8px 10px"}} onClick={e=>e.stopPropagation()}>
                              <div style={{display:"flex",gap:4}}>
                                <button style={{fontSize:10,fontWeight:600,padding:"3px 7px",borderRadius:4,border:"none",cursor:"pointer",background:"#EBF3FC",color:C.blue}} onClick={()=>setEditRec({...r})}>Edit</button>
                                <button style={{fontSize:10,fontWeight:600,padding:"3px 7px",borderRadius:4,border:"none",cursor:"pointer",background:"#FEF2F2",color:C.red}} onClick={()=>deleteRec(r.id)}>Del</button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>

            {/* Right panel: natural language updates */}
            <div style={{width:290,flexShrink:0,borderLeft:`1px solid ${C.border}`,background:C.white,display:"flex",flexDirection:"column"}}>
              <div style={{background:C.navy,padding:"9px 13px",fontFamily:"monospace",fontSize:9,letterSpacing:1,color:C.lb,textTransform:"uppercase"}}>Update Records</div>
              <div style={{flex:1,overflowY:"auto",padding:"12px 14px",display:"flex",flexDirection:"column",gap:9}}>
                <div style={{background:"#F0EDE8",borderRadius:7,padding:"10px 12px",fontSize:11.5,color:C.navy,lineHeight:1.7}}>
                  <strong style={{display:"block",fontSize:9,color:C.blue,textTransform:"uppercase",letterSpacing:.5,marginBottom:4}}>Just tell me</strong>
                  "John Smith at Kapitus — 3 opens, no reply"<br/>
                  "Sarah at Aprimo replied, book a meeting"<br/>
                  "Marcus Lee — dead, no response"<br/>
                  "FIA Tech — opened, they responded"
                </div>
                {trkHistory.map((m,i)=>(
                  <div key={i} style={{display:"flex",gap:7,flexDirection:m.role==="user"?"row-reverse":"row"}}>
                    <div style={{width:22,height:22,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,background:m.role==="user"?C.blue:C.navy,color:m.role==="user"?C.white:C.lb}}>{m.role==="user"?"CH":"Σ"}</div>
                    <div style={{maxWidth:"85%",padding:"8px 11px",borderRadius:8,fontSize:12,lineHeight:1.6,whiteSpace:"pre-wrap",background:m.role==="user"?C.navy:C.cream,color:m.role==="user"?C.white:C.navy,border:m.role==="user"?"none":`1px solid ${C.border}`}}>{m.text}</div>
                  </div>
                ))}
                {trkLoading && (
                  <div style={{display:"flex",gap:7}}>
                    <div style={{width:22,height:22,borderRadius:"50%",background:C.navy,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,color:C.lb}}>Σ</div>
                    <div style={{padding:"8px 11px",borderRadius:8,background:C.cream,border:`1px solid ${C.border}`}}><Dots/></div>
                  </div>
                )}
                <div ref={trkChatEndRef}/>
              </div>
              <div style={{padding:"10px 14px",borderTop:`1px solid ${C.border}`}}>
                <div style={{display:"flex",gap:7,alignItems:"flex-end"}}>
                  <textarea value={trkInput} onChange={e=>setTrkInput(e.target.value)} onKeyDown={onTrkKey}
                    placeholder="John Smith at Kapitus — 3 opens..."
                    rows={2} style={{flex:1,fontFamily:"inherit",fontSize:12,padding:"8px 10px",border:`1.5px solid ${C.border}`,borderRadius:7,outline:"none",resize:"none",lineHeight:1.5,maxHeight:90,minHeight:38,color:C.navy,background:C.cream}}/>
                  <button onClick={sendTrkUpdate} disabled={trkLoading} style={{width:36,height:36,background:C.navy,border:"none",borderRadius:7,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ── SIDEBAR (sequence/objections/subjects) ── */}
        {hasSide && (
          <div style={{width:330,flexShrink:0,borderLeft:`1px solid ${C.border}`,background:C.white,display:"flex",flexDirection:"column",overflow:"hidden"}}>
            <div style={{background:C.navy,padding:"9px 13px",fontFamily:"monospace",fontSize:9.5,letterSpacing:1,color:C.lb,textTransform:"uppercase",flexShrink:0,display:"flex",justifyContent:"space-between"}}>
              <span>{mode==="sequence"?"Sequence Output":mode==="objections"?"Objection Map":"Subject Lines"}</span>
              <span style={{fontSize:9,color:"#2D5A88"}}>{mode==="sequence"?"copy = logged as sent":mode==="objections"?"map + reframe":"15 lines + A/B"}</span>
            </div>
            <div style={{flex:1,overflowY:"auto",padding:10}}>
              {mode==="sequence" && !seqResult && <p style={{color:C.gray,fontSize:12.5,textAlign:"center",marginTop:36,lineHeight:1.8,padding:"0 14px"}}>Your sequence will appear here.</p>}
              {mode==="sequence" && seqResult && (
                <>
                  {seqResult.diag?.length>0 && <Accordion title="Pre-Write Diagnostic"><DiagRows rows={seqResult.diag}/></Accordion>}
                  {seqResult.liNote && <SeqPiece label="LinkedIn Note" body={seqResult.liNote} isNote/>}
                  {seqResult.emails?.map(e=>(
                    <SeqPiece
                      key={e.n}
                      label={`Email ${e.n} — ${["","Pain-Led","Peer Use Case","Urgency + Proof","Objection-Aware","Break-Up"][e.n]}${e.type?` · ${e.type}`:""}`}
                      subj={e.subj} day={e.day} body={e.body}
                      onCopy={()=>autoLog(seqResult.meta, e.subj, `Email ${e.n}`)}
                    />
                  ))}
                  {seqResult.strategy && <div style={{marginTop:6,padding:"9px 11px",background:"#F0EDE8",borderRadius:7,fontSize:11,lineHeight:1.7,borderLeft:`3px solid ${C.blue}`}}><div style={{fontSize:9,fontWeight:700,color:C.blue,textTransform:"uppercase",letterSpacing:.7,marginBottom:4}}>Strategy</div>{seqResult.strategy}</div>}
                </>
              )}
              {mode==="objections" && !objResult && <p style={{color:C.gray,fontSize:12.5,textAlign:"center",marginTop:36,lineHeight:1.8,padding:"0 14px"}}>Tell me the account and the exact objection they threw.</p>}
              {mode==="objections" && objResult && (
                <>
                  {objResult.objs?.map((o,i)=><ObjCard key={i} data={o}/>)}
                  {objResult.reSubj && objResult.reBody && (<><div style={{fontSize:9,fontWeight:700,color:C.gray,textTransform:"uppercase",letterSpacing:.9,margin:"10px 0 5px"}}>Reframe Email</div><SeqPiece label="Reframe Email" subj={objResult.reSubj} body={objResult.reBody}/></>)}
                </>
              )}
              {mode==="subjects" && !subjResult && <p style={{color:C.gray,fontSize:12.5,textAlign:"center",marginTop:36,lineHeight:1.8,padding:"0 14px"}}>Give me the account, buyer, stack, and angle.</p>}
              {mode==="subjects" && subjResult && (
                <>
                  <div style={{background:"#F0EDE8",borderRadius:7,padding:"10px 11px",marginBottom:8}}>
                    <div style={{fontSize:9.5,fontWeight:700,color:C.blue,textTransform:"uppercase",letterSpacing:.6,marginBottom:7}}>15 Subject Lines</div>
                    {subjResult.cats?.map(cat=>cat.lines.map((line,i)=>(
                      <div key={cat.label+i} style={{display:"flex",alignItems:"center",gap:6,padding:"4px 0",borderBottom:`1px solid ${C.border}`}}>
                        <span style={{fontSize:9,fontWeight:600,color:C.gray,textTransform:"uppercase",letterSpacing:.5,width:64,flexShrink:0}}>{cat.label}</span>
                        <span style={{fontSize:11.5,color:C.navy,flex:1}}>{line}</span>
                        <CopyBtn text={line} label="Copy" style={{fontSize:9.5,fontWeight:600,color:C.blue,cursor:"pointer",border:"none",background:"none",fontFamily:"inherit"}}/>
                      </div>
                    )))}
                  </div>
                  {subjResult.abt?.length>0 && (
                    <>
                      <div style={{fontSize:9,fontWeight:700,color:C.gray,textTransform:"uppercase",letterSpacing:.9,margin:"10px 0 5px"}}>A/B Tests</div>
                      {subjResult.abt.map((t,i)=>(
                        <div key={i} style={{border:`1px solid ${C.border}`,borderRadius:7,overflow:"hidden",marginBottom:7}}>
                          <div style={{background:C.navy,padding:"6px 11px",fontFamily:"monospace",fontSize:9,letterSpacing:.8,color:C.lb,textTransform:"uppercase"}}>Test {i+1}</div>
                          <div style={{padding:"9px 11px",fontSize:11.5,lineHeight:1.65,color:C.navy}}>
                            {t.hyp  && <><div style={{fontSize:9,fontWeight:700,color:C.blue,textTransform:"uppercase",letterSpacing:.5,marginBottom:2}}>Hypothesis</div><p style={{marginBottom:6}}>{t.hyp}</p></>}
                            {t.meas && <><div style={{fontSize:9,fontWeight:700,color:C.blue,textTransform:"uppercase",letterSpacing:.5,marginBottom:2}}>Measure</div><p style={{marginBottom:6}}>{t.meas}</p></>}
                            {t.learn&& <><div style={{fontSize:9,fontWeight:700,color:C.blue,textTransform:"uppercase",letterSpacing:.5,marginBottom:2}}>Expected Learning</div><p>{t.learn}</p></>}
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                  {subjResult.nrs?.length>0 && (
                    <>
                      <div style={{fontSize:9,fontWeight:700,color:C.gray,textTransform:"uppercase",letterSpacing:.9,margin:"10px 0 5px"}}>Non-Response Causes</div>
                      <div style={{background:"#F0EDE8",borderRadius:7,padding:"9px 11px",fontSize:11.5,lineHeight:1.8,color:C.navy}}>{subjResult.nrs.map((l,i)=><div key={i}>• {l}</div>)}</div>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* EDIT MODAL */}
      {editRec && (
        <div style={{position:"fixed",inset:0,background:"rgba(12,35,64,.55)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200}} onClick={e=>{if(e.target===e.currentTarget)setEditRec(null)}}>
          <div style={{background:C.white,borderRadius:10,width:480,maxWidth:"92vw",overflow:"hidden",boxShadow:"0 20px 60px rgba(12,35,64,.3)"}}>
            <div style={{background:C.navy,padding:"11px 16px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <span style={{fontWeight:700,color:"#fff",fontSize:15}}>Edit Outreach</span>
              <button style={{background:"none",border:"none",color:C.lb,fontSize:20,cursor:"pointer",lineHeight:1}} onClick={()=>setEditRec(null)}>×</button>
            </div>
            <div style={{padding:"14px 16px",display:"flex",flexDirection:"column",gap:9,maxHeight:"65vh",overflowY:"auto"}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
                <div><div style={{fontSize:9.5,fontWeight:600,color:C.gray,textTransform:"uppercase",letterSpacing:.5,marginBottom:3}}>Contact</div><input style={inp} value={editRec.name} onChange={e=>setEditRec(r=>({...r,name:e.target.value}))}/></div>
                <div><div style={{fontSize:9.5,fontWeight:600,color:C.gray,textTransform:"uppercase",letterSpacing:.5,marginBottom:3}}>Company</div><input style={inp} value={editRec.co} onChange={e=>setEditRec(r=>({...r,co:e.target.value}))}/></div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:9}}>
                <div><div style={{fontSize:9.5,fontWeight:600,color:C.gray,textTransform:"uppercase",letterSpacing:.5,marginBottom:3}}>Opens</div><input style={inp} type="number" min="0" value={editRec.opens} onChange={e=>setEditRec(r=>({...r,opens:e.target.value}))}/></div>
                <div><div style={{fontSize:9.5,fontWeight:600,color:C.gray,textTransform:"uppercase",letterSpacing:.5,marginBottom:3}}>Replies</div><input style={inp} type="number" min="0" value={editRec.replies} onChange={e=>setEditRec(r=>({...r,replies:e.target.value}))}/></div>
                <div><div style={{fontSize:9.5,fontWeight:600,color:C.gray,textTransform:"uppercase",letterSpacing:.5,marginBottom:3}}>Status</div>
                  <select style={sel} value={editRec.status} onChange={e=>setEditRec(r=>({...r,status:e.target.value}))}>
                    <option value="sent">Sent</option><option value="opened">Opened</option><option value="replied">Replied</option><option value="meeting">Meeting Booked</option><option value="dead">No Response</option>
                  </select></div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
                <div><div style={{fontSize:9.5,fontWeight:600,color:C.gray,textTransform:"uppercase",letterSpacing:.5,marginBottom:3}}>Type</div>
                  <select style={sel} value={editRec.type||"Cold"} onChange={e=>setEditRec(r=>({...r,type:e.target.value}))}>
                    {["Cold","Email 1","Email 2","Email 3","Email 4","Email 5","LinkedIn","Re-engage"].map(v=><option key={v}>{v}</option>)}
                  </select></div>
                <div><div style={{fontSize:9.5,fontWeight:600,color:C.gray,textTransform:"uppercase",letterSpacing:.5,marginBottom:3}}>Angle</div>
                  <select style={sel} value={editRec.angle||""} onChange={e=>setEditRec(r=>({...r,angle:e.target.value}))}>
                    <option value="">— Select —</option>
                    {angles.map(a=><option key={a}>{a}</option>)}
                  </select></div>
              </div>
              <div><div style={{fontSize:9.5,fontWeight:600,color:C.gray,textTransform:"uppercase",letterSpacing:.5,marginBottom:3}}>Notes</div><textarea style={{...inp,resize:"vertical",minHeight:64}} value={editRec.notes||""} onChange={e=>setEditRec(r=>({...r,notes:e.target.value}))}/></div>
            </div>
            <div style={{padding:"10px 16px",borderTop:`1px solid ${C.border}`,display:"flex",justifyContent:"flex-end",gap:7,background:"#FAFAF8"}}>
              <button style={btnG} onClick={()=>setEditRec(null)}>Cancel</button>
              <button style={btnP} onClick={saveEdit}>Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
