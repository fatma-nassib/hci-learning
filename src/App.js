import { useState } from "react";

// ═══════════════════════════════════════════════════════════════════
// QUESTION BANK — IS 344 HCI (Expanded)
// ═══════════════════════════════════════════════════════════════════
const MODULES = [
  {
    id:"M1", label:"Module 1", name:"Human & Computer Limitations", color:"#3b82f6",
    sections:[
      {
        id:"s_fitts", title:"Fitts's Law & Interaction Laws", icon:"F",
        questions:[
          {id:"f1",type:"mcq",text:"Fitts's Law states that movement time to a target depends on which two variables?",options:["Target colour and screen brightness","Distance to target and width of target","User age and device type","Cursor speed and button shape"],answer:1,explanation:"MT = a + b × log₂(2D/W). Movement Time is determined by Distance D to the target and target Width W. Larger, closer targets are faster to acquire."},
          {id:"f2",type:"mcq",text:"Hick-Hyman Law states that decision time increases as the number of choices:",options:["Decreases linearly","Increases logarithmically","Stays constant regardless of choices","Doubles with each new option"],answer:1,explanation:"RT = b × log₂(n+1). Decision time grows logarithmically with the number of equally probable choices. Used to justify limiting menu items."},
          {id:"f3",type:"truefalse",text:"Doubling the size of a button will exactly double the speed at which users can click it, according to Fitts's Law.",answer:false,explanation:"Fitts's Law uses a logarithmic relationship. Doubling width W reduces movement time, but not by half. The benefit diminishes as the target grows very large."},
          {id:"f4",type:"fill",text:"The formula for Fitts's Law is: MT = a + b × log₂(___)",answer:"2D/W",explanation:"D = distance to target centre, W = target width. The term log₂(2D/W) is called the Index of Difficulty (ID) measured in bits."},
          {id:"f5",type:"definition",term:"Steering Law (Accot-Zhai)",options:["A guideline for designing car navigation systems","A model for movement time through a constrained path or tunnel","A principle for responsive design breakpoints","A rule for colour contrast in interfaces"],answer:1,explanation:"T = a + b × (path_length / path_width). Applies to cascading menus, sliders, and any UI requiring movement through a constrained corridor. Wider, shorter tunnels are faster."},
          {id:"f6",type:"mcq",text:"Which law best explains why a navigation bar with 3 items is faster to use than one with 9 items of the same size?",options:["Fitts's Law","Steering Law","Hick-Hyman Law","Power Law of Practice"],answer:2,explanation:"Hick-Hyman Law governs the cognitive decision time based on number of choices. More options = longer selection time, independent of target size or motor distance."},
          {id:"f7",type:"truefalse",text:"The Power Law of Practice uses a logarithmic function to describe performance improvement over time.",answer:false,explanation:"The Power Law of Practice uses a power function: T = a × N^(-b). Improvement is fastest early and gradually plateaus. It is NOT logarithmic — Hick's Law is logarithmic."},
          {id:"f8",type:"mcq",text:"Miller's Law (1956) about Short-Term Memory capacity states the limit is:",options:["3 ± 1 chunks","5 ± 1 chunks","7 ± 2 chunks","10 ± 3 chunks"],answer:2,explanation:"Miller's 7 ± 2: STM holds 5–9 chunks for 15–30 seconds without rehearsal. Directly informs menu length, form field grouping, and progressive disclosure decisions."},
          {id:"f9",type:"fill",text:"The just-noticeable difference between stimuli is proportional to the magnitude of the original stimulus. This is called ___ Law.",answer:"Weber's",explanation:"Weber's Law: ΔI/I = k. Applied in UI design to ensure contrast differences (colour, size, weight) are large enough to be noticeable against their background."},
          {id:"f10",type:"mcq",text:"A designer moves the primary action button from the top-right corner to the bottom-centre of a mobile screen. Which law directly predicts this will reduce tap time for one-handed use?",options:["Hick's Law","Weber's Law","Fitts's Law","Miller's Law"],answer:2,explanation:"Fitts's Law: the thumb's natural resting position is near the bottom-centre (shorter D). Combined with a larger button (larger W), this minimises Movement Time."},
          {id:"f11",type:"definition",term:"Index of Difficulty (Fitts's Law)",options:["A usability score from 0–10","The logarithmic measure of a target's difficulty to acquire, calculated as log₂(2D/W) in bits","A ranking of interface complexity","The number of steps required to complete a task"],answer:1,explanation:"ID = log₂(2D/W) measured in bits. A button 2cm wide at 10cm distance has a higher ID than one 4cm wide at 5cm distance. Higher ID = harder to acquire = longer movement time."},
          {id:"f12",type:"truefalse",text:"Fitts's Law applies only to mouse input and does not generalise to touchscreen, eye-tracking, or voice pointing.",answer:false,explanation:"Fitts's Law is device-agnostic and has been validated for mouse, touchscreen, eye tracking, joystick, and stylus. Parameters a and b vary by input modality, but the logarithmic model holds across all pointing tasks."},
        ]
      },
      {
        id:"s_memory", title:"Human Memory & Cognition", icon:"M",
        questions:[
          {id:"m1",type:"mcq",text:"Iconic (visual sensory) memory persists for approximately:",options:["250–500 milliseconds","3–4 seconds","15–30 seconds","Several minutes"],answer:0,explanation:"Iconic memory lasts <1 second — it is a pre-attentive buffer. Echoic (auditory) memory lasts 3–4 seconds. Both are types of sensory memory before STM encoding."},
          {id:"m2",type:"definition",term:"Working Memory (Baddeley, 1974)",options:["Long-term storage of procedural skills","A limited-capacity system that temporarily holds and actively manipulates information","The visual buffer for holding images","The unconscious processing system for habits"],answer:1,explanation:"Baddeley's model: phonological loop (verbal), visuospatial sketchpad (visual), episodic buffer (integrates), central executive (controls). It actively processes information, unlike passive STM."},
          {id:"m3",type:"mcq",text:"Which type of Long-Term Memory stores the skill of typing without looking at the keyboard?",options:["Semantic memory","Episodic memory","Procedural memory","Prospective memory"],answer:2,explanation:"Procedural (implicit) memory stores how-to skills. It is implicit — not easily verbalised. Semantic = facts. Episodic = personal events. Prospective = future intentions."},
          {id:"m4",type:"truefalse",text:"Extraneous cognitive load, caused by poor interface design, should be maximised to challenge users and improve learning.",answer:false,explanation:"Sweller's Cognitive Load Theory: extraneous load (from poor design) must be ELIMINATED. Only germane load (schema formation supporting learning) should be fostered. Intrinsic load (task difficulty) cannot be changed."},
          {id:"m5",type:"fill",text:"A user plans to check their account balance after a phone call but forgets. This is a failure of ___ memory.",answer:"prospective",explanation:"Prospective memory = remembering to perform a planned future action. Failures are a major source of errors in multi-step workflows. UI solutions include reminders, cart persistence, and progress indicators."},
          {id:"m6",type:"mcq",text:"Norman's three levels of emotional response are:",options:["Visceral, cognitive, social","Visceral, behavioural, reflective","Sensory, emotional, rational","Physical, mental, emotional"],answer:1,explanation:"Norman (2004): Visceral = immediate sensory reaction (attractive/ugly). Behavioural = pleasure of use and control. Reflective = conscious evaluation, personal meaning, and satisfaction with ownership."},
          {id:"m7",type:"truefalse",text:"Semantic networks, frames, and scripts are three models of how knowledge is organised in Long-Term Memory.",answer:true,explanation:"Semantic networks (concept relationships as nodes + links), Frames (structured templates for objects/situations e.g. 'office'), Scripts (event sequence schemas e.g. 'restaurant visit'). All three inform mental model design."},
          {id:"m8",type:"definition",term:"Chunking (Miller, 1956)",options:["Dividing a screen into equal grid sections","Breaking software into modular components","Grouping individual items into meaningful units to reduce STM load","Compressing image files for faster loading"],answer:2,explanation:"Chunking reorganises items into meaningful units — phone 0712345678 becomes 0712 345 678 (3 chunks not 10 digits). Reduces the effective number of items in STM. Critical for form design and data display."},
          {id:"m9",type:"mcq",text:"Which memory principle most directly justifies always showing the current section name in a navigation bar?",options:["Power Law of Practice","Episodic memory","Recognition over Recall","Prospective memory support"],answer:2,explanation:"Recognition over Recall (Nielsen H6): make context visible rather than requiring users to remember it. A persistent section label means users don't need to hold 'where am I?' in working memory."},
          {id:"m10",type:"fill",text:"The three types of cognitive load in Sweller's theory are intrinsic, germane, and ___ load.",answer:"extraneous",explanation:"Intrinsic (task complexity — cannot reduce), Extraneous (poor interface design — must eliminate), Germane (schema formation supporting learning — foster). All three must be managed in UI design."},
        ]
      },
      {
        id:"s_errors", title:"Errors & Norman's Action Cycle", icon:"E",
        questions:[
          {id:"e1",type:"mcq",text:"Norman's 7-Stage Action Cycle begins with which stage?",options:["Specifying the action","Executing the action","Forming a goal","Perceiving the world state"],answer:2,explanation:"Stage 1: Form a Goal. The full cycle: Goal → Intention → Action Specification → Execution → Perception → Interpretation → Evaluation. Stages 2–4 are Execution; 5–7 are Evaluation."},
          {id:"e2",type:"definition",term:"Gulf of Execution",options:["Network latency making a system slow","The difficulty of knowing how to make the system do what you want","The visual gap between a label and its control","A gap in developer documentation"],answer:1,explanation:"Gulf of Execution: the distance between the user's intention and the available system actions. Closed by visible affordances, labelled controls, and clear action mappings."},
          {id:"e3",type:"mcq",text:"The Gulf of Evaluation refers to:",options:["Difficulty knowing which action to perform","Difficulty understanding what the system has done after an action","Time taken to render a system response","Gap between developer and user mental models"],answer:1,explanation:"Gulf of Evaluation: the distance between the system's presented state and the user's ability to interpret it. Closed by timely, meaningful, understandable feedback at Stage 5 (Perceiving)."},
          {id:"e4",type:"truefalse",text:"A 'slip' in Norman's error taxonomy occurs when the user's intention (goal) is wrong.",answer:false,explanation:"Slips = correct intention, faulty execution (e.g., pressing the wrong key by habit). Mistakes = wrong intention or plan. Both types require different design interventions."},
          {id:"e5",type:"mcq",text:"A user presses Ctrl+Z in a new application expecting Undo, but it triggers Zoom instead. This is a:",options:["Mistake","Description error","Capture error","Mode error"],answer:2,explanation:"Capture error (a type of slip): a familiar, highly practised sequence (Ctrl+Z = Undo) overrides the less-practised intended action. The old habit 'captures' control."},
          {id:"e6",type:"fill",text:"A user types in uppercase because they forgot CAPS LOCK was active. This is a ___ error.",answer:"mode",explanation:"Mode errors: the user performs the correct action for one mode, but the system is in a different mode. Solution: persistent, visible mode indicators (e.g., CAPS LOCK status bar indicator)."},
          {id:"e7",type:"definition",term:"Abowd & Beale 4-Component Framework",options:["A system architecture for cloud computing","An interaction framework mapping translation between User, Input, System, and Output","A four-step usability evaluation process","A model for agile software development"],answer:1,explanation:"The framework traces how the User (human language) produces Input → System interprets and processes → produces Output (presentation language) → User perceives. Translation failures at any stage cause breakdowns."},
          {id:"e8",type:"mcq",text:"Which stage of Norman's Action Cycle is the first to involve the EVALUATION side?",options:["Stage 3: Specify Action","Stage 4: Execute Action","Stage 5: Perceive State of World","Stage 7: Evaluate Outcome"],answer:2,explanation:"Stage 5 (Perceiving) is the first Evaluation stage. Stages 1–4 are Execution (goal → intention → plan → action). Stages 5–7 are Evaluation (perceive → interpret → compare with goal)."},
          {id:"e9",type:"truefalse",text:"According to Nielsen, a response time between 1 and 10 seconds requires a spinning progress indicator.",answer:true,explanation:"1–10 seconds: the user loses the feeling of direct manipulation. A spinner shows the system is working. For >10 seconds, a progress bar with a time estimate prevents the user from assuming the system has frozen."},
          {id:"e10",type:"mcq",text:"A user notices the LaL screen stays blank for 6 seconds after lifting a product. Which Norman stage failed?",options:["Stage 2: Forming an intention","Stage 4: Executing the action","Stage 5: Perceiving the state of the world","Stage 7: Evaluating the outcome"],answer:2,explanation:"Stage 5 (Perceiving): no visible system state change was produced. Even if the system registered the lift, the blank screen provides nothing to perceive, blocking Stages 6 and 7 entirely."},
        ]
      },
    ]
  },
  {
    id:"M2", label:"Module 2", name:"GUI Design Principles & UX", color:"#10b981",
    sections:[
      {
        id:"s_nielsen", title:"Nielsen's 10 Heuristics", icon:"N",
        questions:[
          {id:"n1",type:"mcq",text:"Nielsen's H1 — Visibility of System Status — requires:",options:["Error prevention before errors occur","Always keeping users informed about what is going on through timely feedback","Matching the system to the real world","Providing keyboard shortcuts"],answer:1,explanation:"H1: the system should always keep users informed about what is going on through appropriate feedback within reasonable time. Violation: a button with no loading state after a click."},
          {id:"n2",type:"mcq",text:"A mobile app shows a technical error code '404_DB_TIMEOUT' with no explanation. Which heuristic is violated?",options:["H5 Error Prevention","H4 Consistency","H9 Help Recover from Errors","H2 Match with Real World"],answer:2,explanation:"H9: error messages must be in plain language, precisely identify the problem, and constructively suggest a solution. Technical codes are meaningless to users and violate all three H9 criteria."},
          {id:"n3",type:"truefalse",text:"Heuristic evaluation requires representative end-users to interact with the system during the evaluation session.",answer:false,explanation:"Heuristic evaluation is an expert inspection method. Evaluators are usability experts — NOT end-users. They inspect the interface independently against the 10 heuristics. User testing uses actual end-users."},
          {id:"n4",type:"definition",term:"H6 — Recognition over Recall",options:["The system automatically recalls past user actions","Make objects, actions, and options visible to minimise the user's memory load","Users should recognise the system's branding","The system logs and recalls all user errors"],answer:1,explanation:"H6: users should not need to remember information from one part of the UI to use another. Instructions and context should be visible where needed, not stored in the user's head."},
          {id:"n5",type:"mcq",text:"Which heuristic supports adding keyboard shortcuts for expert users while keeping menus visible for novices?",options:["H3 User Control","H4 Consistency","H7 Flexibility and Efficiency","H8 Minimalist Design"],answer:2,explanation:"H7: accelerators (keyboard shortcuts, gestures, macros) allow experts to complete tasks faster without changing the interface for novices. Both user paths coexist."},
          {id:"n6",type:"fill",text:"According to Nielsen, a single heuristic evaluator typically finds approximately ___% of usability problems.",answer:"35",explanation:"1 evaluator ≈ 35%, 3 evaluators ≈ 60–70%, 5 evaluators ≈ 75–85%. The diminishing returns curve justifies the cost-effective 3–5 evaluator recommendation."},
          {id:"n7",type:"mcq",text:"H8 — Aesthetic and Minimalist Design — warns against:",options:["Using colour","Irrelevant or rarely needed information that competes with relevant content","All animation","Responsive layouts"],answer:1,explanation:"H8: every extra unit of information competes with relevant information and reduces its visibility. Every element must earn its place. Remove anything that does not serve the immediate user goal."},
          {id:"n8",type:"truefalse",text:"H3 (User Control and Freedom) requires that every single action in a system must be reversible.",answer:false,explanation:"H3 requires clearly marked emergency exits — undo, redo, cancel paths — for common mistakes. Not every action must be reversible, but recovery paths must exist and be clearly visible."},
          {id:"n9",type:"mcq",text:"A banking app uses identical visual styles for both 'Confirm Transfer' and 'Cancel' buttons. Which heuristic is primarily violated?",options:["H1 Visibility","H4 Consistency","H5 Error Prevention","H9 Recovery from Errors"],answer:2,explanation:"H5 Error Prevention: prevent the problem before it occurs. Visually identical opposing action buttons remove the primary prevention layer, making accidental confirmation easy."},
          {id:"n10",type:"mcq",text:"H4 — Consistency and Standards — means users should not:",options:["Use keyboard shortcuts","Wonder whether different words or actions in the interface mean the same thing","See progress indicators","Access help documentation"],answer:1,explanation:"H4: consistency within the product (internal) and with platform conventions (external). Same words = same meaning. Same visual style = same behaviour. Inconsistency forces unnecessary cognitive effort."},
          {id:"n11",type:"definition",term:"Heuristic Evaluation Severity Rating 4",options:["A cosmetic problem with no real impact","A minor issue, low priority to fix","A major issue, important to fix before release","A usability catastrophe — imperative to fix before release"],answer:3,explanation:"Severity 0=not a problem, 1=cosmetic, 2=minor, 3=major/important, 4=catastrophe/must fix. Severity combines frequency, impact, and persistence in the rating decision."},
          {id:"n12",type:"truefalse",text:"H2 (Match with Real World) is violated when a system uses the term 'Abort Process' instead of 'Cancel'.",answer:true,explanation:"H2: use words, phrases, and concepts familiar to the user rather than system-oriented terminology. 'Abort Process' is technical jargon. 'Cancel' matches real-world language and user expectation."},
        ]
      },
      {
        id:"s_shneiderman", title:"Shneiderman's 8 Golden Rules", icon:"S",
        questions:[
          {id:"s1",type:"mcq",text:"Shneiderman's Rule 1 — Strive for Consistency — requires:",options:["All buttons to be the same colour","Consistent terminology, layout, and action sequences throughout the system","Identical page layouts across all screens","All users to follow the same workflow"],answer:1,explanation:"Rule 1: consistent sequences, identical terminology in menus/prompts/help, consistent use of colour/layout. Internal consistency (within product) and external consistency (with platform standards)."},
          {id:"s2",type:"truefalse",text:"Rule 7 (Support Internal Locus of Control) means the system should proactively trigger actions without user initiation.",answer:false,explanation:"Rule 7 requires the opposite: users must feel they are INITIATING actions. Unexpected system-initiated changes violate users' sense of control and predictability."},
          {id:"s3",type:"definition",term:"Closure in Dialogue Design (Rule 4)",options:["All dialogues must have a cancel button","Organise action sequences into groups with a clear beginning, middle, and end giving users a sense of accomplishment","Modal dialogs must always appear last","Users must confirm the end of every task"],answer:1,explanation:"Rule 4: group tasks into logical sequences with clear completion signals. Closure reduces working memory load by explicitly indicating a group of actions is complete (e.g., 'Order confirmed')."},
          {id:"s4",type:"mcq",text:"Which rule is violated when a 3-minute file upload cannot be cancelled?",options:["Rule 2: Shortcuts","Rule 6: Easy Reversal","Rule 7: Internal Locus of Control","Rule 5: Error Handling"],answer:2,explanation:"Rule 7: if a long operation cannot be cancelled, the system has taken control away from the user. Internal locus of control requires users to always feel in command of the system."},
          {id:"s5",type:"fill",text:"Shneiderman's Rule 8 states: Reduce ___ Memory Load.",answer:"short-term",explanation:"Rule 8: STM capacity is limited (7±2 chunks). Display context where it is needed. Do not require users to remember information from one screen to use in another."},
          {id:"s6",type:"mcq",text:"A mobile app shows an 'Order Confirmed' screen after checkout is complete. This implements:",options:["Rule 1: Consistency","Rule 4: Design for Closure","Rule 8: Reduce Memory Load","Rule 3: Feedback"],answer:1,explanation:"Rule 4 — Design for Closure: the 'Order Confirmed' screen explicitly signals completion of the checkout sequence, giving users a clear sense of accomplishment and a definite endpoint."},
          {id:"s7",type:"truefalse",text:"Rule 5 (Simple Error Handling) includes designing interfaces to prevent serious errors from occurring in the first place.",answer:true,explanation:"Rule 5 has two parts: prevention (design so serious errors are difficult to make) and recovery (if errors do occur, the system detects them and offers specific, simple recovery instructions)."},
          {id:"s8",type:"mcq",text:"Permanent deletion of an account without a confirmation dialog violates which rule?",options:["Rule 1: Consistency","Rule 6: Permit Easy Reversal","Rule 8: Reduce Memory Load","Rule 2: Shortcuts"],answer:1,explanation:"Rule 6 — Permit Easy Reversal: reversible actions reduce anxiety. For irreversible actions (account deletion), require explicit multi-step confirmation before executing the destructive operation."},
        ]
      },
      {
        id:"s_gui_styles", title:"Interaction Styles & GUI Design", icon:"G",
        questions:[
          {id:"g1",type:"mcq",text:"Which interaction style requires the user to remember exact command syntax?",options:["Direct Manipulation","Menu Selection","Command Line Interface","Form Fill-In"],answer:2,explanation:"CLI requires recall (memory-based). Direct manipulation and menus require recognition (lower memory load). This is the core trade-off: CLI offers more power and automation but at a higher memory cost."},
          {id:"g2",type:"definition",term:"Direct Manipulation (Shneiderman, 1983)",options:["Directly accessing a database via SQL","Interaction characterised by continuous object representation, physical actions rather than syntax, and immediate reversible feedback","Using drag gestures exclusively","Manipulating objects through a command-line terminal"],answer:1,explanation:"Shneiderman's DM: (1) continuous visible representation of objects, (2) physical actions not syntax, (3) rapid incremental reversible operations, (4) immediate feedback after every action. Foundation of modern GUI."},
          {id:"g3",type:"truefalse",text:"Neomorphism is a highly accessible design style due to its subtle, soft visual elements.",answer:false,explanation:"Neomorphism produces contrast ratios of 1.2:1–1.8:1, far below WCAG AA minimums (4.5:1 text, 3:1 large text). Its defining characteristic — monochromatic low-contrast shadows — structurally fails accessibility."},
          {id:"g4",type:"mcq",text:"WIMP stands for:",options:["Web, Interface, Mobile, Page","Windows, Icons, Menus, Pointer","Widgets, Input, Modal, Panel","Workspace, Interaction, Management, Protocol"],answer:1,explanation:"WIMP = Windows, Icons, Menus, Pointer. Introduced with Xerox Star (1981), popularised by Apple Macintosh (1984). Remains the dominant desktop interaction paradigm today."},
          {id:"g5",type:"fill",text:"The design style removing all skeuomorphic 3D depth effects, introduced by Microsoft in 2010 and adopted by Apple in iOS 7, is called ___ design.",answer:"flat",explanation:"Flat design removes gradients, shadows, and bevels. Critique: loss of affordance cues that communicated interactivity. Led to 'ghost button' problems where interactive elements look static."},
          {id:"g6",type:"mcq",text:"WCAG 2.1 Level AA requires a minimum contrast ratio for normal body text of:",options:["2:1","3:1","4.5:1","7:1"],answer:2,explanation:"WCAG 2.1 SC 1.4.3 (Level AA): 4.5:1 for normal text. 3:1 for large text (18pt+ or 14pt bold). Level AAA requires 7:1 for normal text and 4.5:1 for large text."},
          {id:"g7",type:"definition",term:"Affordance (Norman, 1988)",options:["A financial subsidy for technology adoption","A perceived property of an object that signals how it can be used, independent of any label","The maximum load a server can handle","An assistive technology accommodation"],answer:1,explanation:"Norman operationalised Gibson's concept: 'perceived affordance' is the visual/tactile cue (button edge, underline, 3D shadow) communicating interaction possibility without instruction."},
          {id:"g8",type:"truefalse",text:"The Model-View-Controller (MVC) pattern separates data (Model), presentation (View), and interaction logic (Controller).",answer:true,explanation:"MVC: Model holds data and business logic; View renders the UI; Controller handles user input and mediates. Enables independent development and testing of each layer."},
          {id:"g9",type:"mcq",text:"Material Design 3 uses which baseline grid for spacing and component sizing?",options:["4 dp","8 dp","12 dp","16 dp"],answer:1,explanation:"Material Design uses an 8 dp grid (4 dp for fine-grained alignment). All heights, paddings, and margins are multiples of 8 dp, ensuring consistent visual rhythm across the interface."},
          {id:"g10",type:"mcq",text:"Which design movement combined depth with monochromatic backgrounds to create 'extruded from the surface' elements?",options:["Material Design","Glassmorphism","Flat Design","Neomorphism"],answer:3,explanation:"Neomorphism (2020): elements appear extruded from the background using two shadows (light-source and dark-source). Aesthetically distinctive but critically fails WCAG contrast requirements."},
        ]
      },
      {
        id:"s_ux", title:"UX Design, Personas & Inclusive Design", icon:"U",
        questions:[
          {id:"u1",type:"mcq",text:"A persona is best defined as:",options:["A real named user who participates in usability testing","A fictional but research-grounded representation of a user group","A legal user agreement document","A server-side user authentication profile"],answer:1,explanation:"Personas (Cooper, 1999): fictional characters built from real user research (interviews, observations, surveys). They represent shared goals, behaviours, and characteristics of a user group — not specific individuals."},
          {id:"u2",type:"truefalse",text:"ISO 9241-210 User-Centred Design requires actual users to write the source code of the final product.",answer:false,explanation:"ISO 9241-210 requires involving users THROUGHOUT the design process (requirements, evaluation, iteration) — not in implementation. The four UCD principles: understand context, involve users, evaluate, iterate."},
          {id:"u3",type:"definition",term:"WCAG 2.1 POUR Principles",options:["Privacy, Openness, Usability, Reliability","Perceivable, Operable, Understandable, Robust","Portable, Optimised, Uniform, Responsive","Personalised, Offline, Universal, Readable"],answer:1,explanation:"POUR: Perceivable (info presentable to all senses), Operable (UI components operable by all users), Understandable (content and UI understandable), Robust (content interpreted by current and future assistive tech)."},
          {id:"u4",type:"mcq",text:"Design Thinking follows which sequence?",options:["Prototype → Empathise → Define → Ideate → Test","Define → Empathise → Ideate → Test → Prototype","Empathise → Define → Ideate → Prototype → Test","Ideate → Empathise → Define → Prototype → Test"],answer:2,explanation:"Design Thinking (IDEO/d.school): Empathise (understand users) → Define (problem statement) → Ideate (generate solutions) → Prototype (build) → Test (evaluate). Iterative — test insights loop back to any stage."},
          {id:"u5",type:"fill",text:"The design principle ensuring products are usable by all people without specialised adaptation is called ___ design.",answer:"inclusive",explanation:"Inclusive (Universal) Design: Ron Mace (1998). Seven principles include equitable use, flexibility in use, simple and intuitive use, perceptible information, and tolerance for error."},
          {id:"u6",type:"truefalse",text:"A Product Manager is considered a core UX team role.",answer:false,explanation:"Core UX roles: UX Researcher, Information Architect, Interaction Designer, UI Designer, Content Writer, Visual Designer. Product Manager is a distinct role that collaborates with UX but is not part of the UX discipline."},
          {id:"u7",type:"mcq",text:"Progressive disclosure in UI design refers to:",options:["Gradually loading images as the user scrolls","Revealing interface complexity progressively as the user's expertise and task context grows","Showing more ads as users spend more time","Loading data progressively from a server"],answer:1,explanation:"Progressive disclosure: present only features relevant to the current task/skill level. Advanced options appear on demand. Reduces cognitive load for novices while preserving functionality for experts."},
          {id:"u8",type:"mcq",text:"Which of the following is a valid usability metric?",options:["Number of clicks to complete a task (fewer is always better)","Task completion rate","Number of colours used in the interface","Lines of code in the component"],answer:1,explanation:"Valid metrics: task completion rate, time on task, error rate, back-button clicks (navigation confusion), SUS score. 'Number of clicks' alone is NOT a valid metric — some tasks legitimately require many steps."},
        ]
      },
    ]
  },
  {
    id:"M3", label:"Module 3", name:"User-Centred Evaluation", color:"#8b5cf6",
    sections:[
      {
        id:"s_eval_methods", title:"Evaluation Methods Overview", icon:"V",
        questions:[
          {id:"v1",type:"mcq",text:"Formative evaluation is best described as:",options:["Evaluation after deployment to measure final quality","Evaluation during design to find problems and guide improvement","Evaluation using only quantitative metrics","Evaluation conducted exclusively in laboratories"],answer:1,explanation:"Formative = diagnosis during design (what to fix?). Summative = judgement at completion (how good is it?). A complete design lifecycle requires both."},
          {id:"v2",type:"definition",term:"Think-Aloud Protocol",options:["A system for voice-command navigation","A method where users verbalise their thoughts while performing tasks, revealing cognitive processes","A post-session group interview","A recorded playback of all keystrokes"],answer:1,explanation:"Lewis (1982): users narrate thoughts, expectations, and confusions during tasks. Concurrent (simultaneous) or Retrospective (post-task video review). Directly reveals mental models and decision points."},
          {id:"v3",type:"truefalse",text:"Both cognitive walkthrough and heuristic evaluation require representative end-users as participants.",answer:false,explanation:"Both are expert inspection methods — no users required. Cognitive walkthrough: experts simulate a new user's problem-solving. Heuristic evaluation: experts inspect against Nielsen's 10 heuristics."},
          {id:"v4",type:"fill",text:"GOMS stands for Goals, Operators, Methods, and ___ rules.",answer:"Selection",explanation:"GOMS: Goals (desired outcomes), Operators (atomic available actions), Methods (sequences achieving a goal), Selection rules (choosing between methods). Used to predict task execution time for expert users."},
          {id:"v5",type:"mcq",text:"In KLM, the M (Mental Preparation) operator takes approximately:",options:["0.2 seconds","0.4 seconds","1.1 seconds","1.35 seconds"],answer:3,explanation:"KLM times: K=0.2s, H=0.4s, D=0.9s, P=1.1s, M=1.35s. M is added before operators requiring decision or recall. Total task time = sum of all operator times."},
          {id:"v6",type:"truefalse",text:"The System Usability Scale (SUS) score of 68 is considered the average / above-average threshold.",answer:true,explanation:"SUS (Brooke 1996): >80=Excellent (A), 68–80=Good (B), 51–68=Below Average (D), <51=Unacceptable (F). Score 68 is the average boundary. Widely used for perceived usability benchmarking."},
          {id:"v7",type:"mcq",text:"Which method provides the highest ecological validity by observing users in their natural environment?",options:["Laboratory usability test","Heuristic evaluation","Field study / contextual inquiry","Online A/B test"],answer:2,explanation:"Ecological validity: how well results generalise to the real world. Field studies (natural setting, real tasks, real tools, real interruptions) have the highest ecological validity."},
          {id:"v8",type:"definition",term:"Competitive Evaluation",options:["Evaluating developers' performance","Benchmarking a system against competitor products on defined metrics","A method where two UX teams compete to find the most issues","Comparing two versions of the same system"],answer:1,explanation:"Competitive evaluation: uses quantitative metrics (task completion rate, time, errors, SUS) to compare multiple systems. Reveals relative strengths, feature gaps, and user preferences across alternatives."},
          {id:"v9",type:"mcq",text:"Specification-Driven Evaluation (SDE) verifies whether:",options:["Users can complete tasks successfully","The system meets its defined technical and functional specifications","The interface is aesthetically pleasing","The system is faster than competitors"],answer:1,explanation:"SDE: technical conformance testing — does the system do what was specified? Complements UCE but cannot replace it. A spec-compliant system can still fail real users badly."},
          {id:"v10",type:"fill",text:"The 4 CW (Cognitive Walkthrough) questions ask: (1) correct goal? (2) action visible? (3) action understood? (4) progress ___?",answer:"evident",explanation:"The 4 questions per step: Will users try to achieve the right effect? Will users notice the correct action? Will they connect action to effect? Will they see that progress is being made toward their goal?"},
        ]
      },
      {
        id:"s_cw_he", title:"Cognitive Walkthrough & Heuristic Evaluation", icon:"C",
        questions:[
          {id:"c1",type:"mcq",text:"The cognitive walkthrough method asks evaluators to answer how many questions at each action step?",options:["2","3","4","6"],answer:2,explanation:"4 CW questions per step: (1) correct goal? (2) action visible? (3) action understood? (4) progress evident? Evaluators simulate the thought process of a new user encountering the interface for the first time."},
          {id:"c2",type:"definition",term:"Cognitive Walkthrough (Lewis & Polson, 1990)",options:["A physical tour of the development team's office","An expert method simulating a new user's step-by-step problem-solving through an interface","A walkthrough of the system code by a developer","A usability test conducted in a retail environment"],answer:1,explanation:"CW: evaluators work through task scenarios step by step, asking at each step whether a new user would know what to do and whether the interface provides sufficient guidance and feedback."},
          {id:"c3",type:"truefalse",text:"Cognitive walkthrough is particularly effective at finding learnability problems for first-time users.",answer:true,explanation:"CW is specifically designed to evaluate learnability for new users. Its 4 questions are framed from the perspective of someone with no prior knowledge of the system, making it ideal for onboarding design."},
          {id:"c4",type:"mcq",text:"Heuristic evaluation produces highest problem coverage when evaluators work:",options:["Together in a group with a moderator","Sequentially, each building on the previous findings","Independently, then combining findings","In pairs, one using the interface and one observing"],answer:2,explanation:"Independent evaluation prevents bias contamination between evaluators. Each evaluator conducts their session alone. Results are then aggregated. Independence is essential to maximise unique problem discovery."},
          {id:"c5",type:"fill",text:"In heuristic evaluation, problems are rated on a severity scale from 0 to ___.",answer:"4",explanation:"0=not a problem, 1=cosmetic only, 2=minor usability issue, 3=major issue (important to fix), 4=usability catastrophe (must fix before release). Severity guides remediation prioritisation."},
          {id:"c6",type:"mcq",text:"Review-based evaluation uses which data source?",options:["Laboratory eye-tracking data","App store reviews and user-generated feedback","Automated usability testing tools","Competitor sales data"],answer:1,explanation:"Review-based evaluation: mines Google Play Store/App Store reviews, social media, and support tickets for recurring usability themes. Provides large-scale qualitative data at near-zero cost."},
          {id:"c7",type:"truefalse",text:"A single heuristic evaluator finds approximately 75% of all usability problems.",answer:false,explanation:"1 evaluator ≈ 35%, 3 ≈ 60–70%, 5 ≈ 75–85%. This diminishing returns relationship is why Nielsen recommends 3–5 evaluators as the cost-effective optimal number."},
          {id:"c8",type:"mcq",text:"Nielsen's extended speech UI heuristics add rules for which interaction modality?",options:["Touchscreen gesture input","Voice-only and conversational AI interfaces","Augmented reality head tracking","Biometric authentication"],answer:1,explanation:"Speech/Voice UI heuristics (S11–S17) address: turn-taking management, audio feedback design, dictation accuracy handling, earcon design, and performance in noisy environments."},
        ]
      },
      {
        id:"s_ucse", title:"User-Centred Software Evaluation (UCSE)", icon:"W",
        questions:[
          {id:"w1",type:"definition",term:"User Primacy Principle (UCSE)",options:["Technical performance specs take priority over user preferences","Real users' needs and experiences — not technical elegance — are the ultimate measure of quality","The most frequent user type determines all design decisions","Developer experience defines the quality standard"],answer:1,explanation:"User primacy: the user is the ultimate arbiter of quality. A technically perfect system that users cannot use effectively is a failure. All evaluation decisions are driven by user outcomes."},
          {id:"w2",type:"truefalse",text:"Specification-Driven Evaluation alone is sufficient for validating safety-critical interactive systems.",answer:false,explanation:"SDE verifies technical correctness. UCE reveals how real users interact with a correct system. A spec-compliant system can still produce catastrophic user errors in safety-critical contexts."},
          {id:"w3",type:"mcq",text:"A Tanzanian farmer consistently says the LaL system is 'very good' despite making errors. This is called:",options:["Confirmation bias","Social desirability / authority deference bias","Anchoring bias","Recency bias"],answer:1,explanation:"Authority deference: participants give positive responses to perceived authority figures (the researcher). Mitigation: frame errors as system faults not user faults; use community co-facilitators; avoid institutional settings."},
          {id:"w4",type:"fill",text:"Nielsen's 5-user heuristic states that approximately ___ participants are sufficient to find ~85% of major usability problems in formative testing.",answer:"5",explanation:"5 users in formative testing: the most severe and frequent problems are encountered by nearly every user. The 5th participant adds diminishing marginal value. Does NOT apply to summative statistical testing."},
          {id:"w5",type:"mcq",text:"Why is concurrent think-aloud particularly demanding for low-literacy participants?",options:["It requires reading skill","It imposes dual-task cognitive load — performing the task and narrating simultaneously","It requires formal spoken language","Sessions run significantly longer"],answer:1,explanation:"Concurrent TA: dual-task demand requires simultaneously executing the interface task AND verbalising thoughts. For users unaccustomed to introspective narration, this significantly disrupts natural task behaviour."},
          {id:"w6",type:"mcq",text:"Which data collection method provides the most objective usability data by recording actual behaviour?",options:["Post-task interviews","Concurrent think-aloud","System interaction logs and analytics","User satisfaction questionnaires"],answer:2,explanation:"Interaction logs: capture actual behaviour — time on task, navigation paths, error events, retry counts, task abandonment — without self-report bias, memory distortion, or social desirability effects."},
          {id:"w7",type:"truefalse",text:"Personas constructed only from researcher interview data without community member-checking have lower validity for representing low-literacy users.",answer:true,explanation:"Researcher-only personas carry interpretation bias and cultural assumptions. Member-checking (sharing personas with community representatives for validation) is essential to ensure authentic representation."},
          {id:"w8",type:"definition",term:"Ecological Validity",options:["Using sustainable materials in interface design","The degree to which evaluation conditions reflect the real-world context of use","Statistical validity of sample size","Compliance with environmental regulations"],answer:1,explanation:"Ecological validity: how well study conditions and results generalise to real-world settings. Lab tests control variables but sacrifice ecological validity. Field studies maximise ecological validity."},
        ]
      },
    ]
  },
  {
    id:"M4", label:"Module 4", name:"Interaction for New Environments", color:"#0891b2",
    sections:[
      {
        id:"s_xr", title:"Extended Reality (VR & AR)", icon:"X",
        questions:[
          {id:"x1",type:"mcq",text:"Milgram & Kishino's Reality-Virtuality Continuum (1994) spans from:",options:["Mobile to Desktop","Real Environment to Virtual Environment","2D to 3D rendering","Low-fidelity to high-fidelity prototypes"],answer:1,explanation:"The RV Continuum: Real Environment → Augmented Reality (mostly real) → Mixed Reality → Augmented Virtuality (mostly virtual) → Virtual Reality. XR = the umbrella term for the full spectrum."},
          {id:"x2",type:"definition",term:"Presence (VR, LaValle)",options:["Physical location of the VR headset","The subjective psychological sensation of actually being in the virtual environment","Frame rate stability in a VR application","Network quality in a multi-user VR session"],answer:1,explanation:"Presence = Place Illusion (sensation of being somewhere) + Plausibility Illusion (sensation that events are real). Presence is the defining quality enabling VR's unique training and simulation applications."},
          {id:"x3",type:"truefalse",text:"LaValle recommends motion-to-photon latency must remain below 20ms to prevent VR-induced discomfort.",answer:true,explanation:"LaValle: >20ms latency creates a noticeable mismatch between predicted and actual visual position. At >50ms, most users experience cybersickness. Modern headsets achieve 10–15ms using asynchronous spacewarp techniques."},
          {id:"x4",type:"mcq",text:"Cybersickness is primarily caused by (Sensory Conflict Theory):",options:["Low screen resolution","Visual system signalling movement while vestibular system signals no movement","Heavy headset weight","Slow CPU processing"],answer:1,explanation:"Reason & Brand: the vestibular system (inner ear + proprioception) reports no physical movement while the visual system reports strong optic flow. This unresolved conflict triggers the nausea response."},
          {id:"x5",type:"fill",text:"The XR prototyping fidelity model (Krauß et al., CHI 2022) defines four dimensions: visual, spatial, interaction, and ___ fidelity.",answer:"tracking",explanation:"Tracking fidelity: how accurately the prototype tracks real-world user movements (head, hands, body). Low tracking fidelity misses DoF-related usability issues. Each dimension can be varied independently."},
          {id:"x6",type:"mcq",text:"Marker-based AR triggers virtual overlays based on:",options:["GPS coordinates","Recognised reference images (QR codes, barcodes, custom markers) detected by camera","Bluetooth proximity signals","NFC chip detection"],answer:1,explanation:"Marker-based AR: camera detects a registered reference image and calculates its 6DoF pose (position + orientation), enabling precise spatial alignment of the virtual overlay relative to the physical marker."},
          {id:"x7",type:"truefalse",text:"Teleportation locomotion eliminates cybersickness by producing no visual motion signal (no optic flow).",answer:true,explanation:"Teleportation moves the user instantly to a new location with no intermediate optic flow. This eliminates vection (the sensation of self-motion) and removes the vestibular-visual conflict causing sickness."},
          {id:"x8",type:"mcq",text:"Ashtari et al. (CHI 2020) identified Barrier 2 for XR creators as:",options:["Lack of XR guidelines","Cannot experience the design without a full prototype","Too many hardware options","Insufficient rendering power"],answer:1,explanation:"Barrier 2: spatial scale, depth, immersion, and field-of-view cannot be adequately assessed on a 2D monitor. Designers must build full headset prototypes to evaluate XR experiences, making early iteration expensive."},
        ]
      },
      {
        id:"s_mobile_ai", title:"Mobile Design & AI Interaction", icon:"A",
        questions:[
          {id:"a1",type:"mcq",text:"Material Design 3 recommends a minimum touch target size of:",options:["24×24dp","36×36dp","48×48dp","64×64dp"],answer:2,explanation:"48×48dp minimum (iOS HIG: 44×44pt). Smaller targets increase mis-tap rate, especially during movement or for users with motor impairments or hand tremor."},
          {id:"a2",type:"definition",term:"Offline-First Architecture",options:["An app that only works without internet","Core functionality operates from local cached data; network sync occurs in the background when available","An approach disabling all network requests","A system storing all data in browser cookies"],answer:1,explanation:"Offline-first: the app never blocks UI on a network request. Reads from local cache; writes queue locally and sync when connectivity restores. Critical for low-connectivity environments like rural Tanzania."},
          {id:"a3",type:"mcq",text:"Context-aware computing systems adapt behaviour based on which sensed dimensions?",options:["Only GPS location","Location, activity, time, user identity, and environmental conditions","Only accelerometer data","Only network connectivity status"],answer:1,explanation:"Dourish: context dimensions include location (GPS), physical activity (accelerometer), time (clock), user identity (auth), and environmental conditions (light, noise, temperature). Systems adapt interaction across all dimensions."},
          {id:"a4",type:"fill",text:"The mobile security technique preventing man-in-the-middle attacks by embedding the expected server certificate hash in the app is called certificate ___.",answer:"pinning",explanation:"Certificate pinning: the app stores the expected server certificate hash and rejects TLS connections with non-matching certificates, even if signed by a trusted CA. Critical for banking apps on public Wi-Fi."},
          {id:"a5",type:"truefalse",text:"Flutter renders native Android and iOS components, ensuring the interface looks identical to native apps on each platform.",answer:false,explanation:"Flutter uses its own Impeller/Skia rendering engine to draw widgets — not native platform components. This enables pixel-perfect cross-platform consistency but results in slightly non-native aesthetics."},
          {id:"a6",type:"definition",term:"Shared Control Design (AI-HCI)",options:["Multiple users editing simultaneously","A design approach maintaining human oversight and intervention capability as AI automation increases","An algorithm distributing server load","A method for sharing UI components between teams"],answer:1,explanation:"Shared control: as AI automation increases (Sheridan & Verplank's 10 levels), design must maintain human ability to monitor, intervene, correct, and override AI decisions. Prevents automation surprise and skill decay."},
          {id:"a7",type:"mcq",text:"XAI (Explainable AI) is important in UI design primarily because:",options:["It makes AI faster","It helps users calibrate appropriate trust in AI decisions","It reduces API costs","It simplifies model architecture"],answer:1,explanation:"XAI patterns (saliency maps, confidence scores, counterfactual explanations) help users understand WHY the AI reached a conclusion, enabling informed decisions about when to trust vs. override the AI recommendation."},
          {id:"a8",type:"mcq",text:"In a confidence-adaptive UI, what should happen when AI confidence falls below 60%?",options:["Auto-display the most likely result","Show the result with a verify option","Ask the user to provide additional input or try again","Disable the feature entirely"],answer:2,explanation:"Confidence-adaptive pattern: >90% = auto-display, 60–90% = show result with verify option, <60% = request additional input (re-scan, alternative method). Aligns automation level with system reliability."},
        ]
      },
    ]
  },
  {
    id:"M5", label:"Module 5", name:"GUI Programming", color:"#f59e0b",
    sections:[
      {
        id:"s_android", title:"Android Architecture & Development", icon:"D",
        questions:[
          {id:"d1",type:"mcq",text:"In Android, which component is the entry point for user interaction and hosts Fragments?",options:["Service","BroadcastReceiver","Activity","ContentProvider"],answer:2,explanation:"Activity: the window into the application. In modern single-Activity architecture, one MainActivity hosts all navigation Fragments. The Fragment back stack is managed by the Navigation Component."},
          {id:"d2",type:"definition",term:"ViewModel (Android Jetpack)",options:["A template file for UI layout design","A lifecycle-aware component that survives configuration changes and holds UI-related state","A database schema definition class","A tool for animating screen transitions"],answer:1,explanation:"ViewModel survives Activity/Fragment recreation during configuration changes (rotation, language). All UI state — scan results, product data, AI responses — must be stored here, never in Fragment instance variables."},
          {id:"d3",type:"truefalse",text:"Android ViewBinding creates null-safe binding references for all views with IDs in the XML layout file.",answer:true,explanation:"ViewBinding generates a binding class with non-null properties for each view with an ID. Eliminates NullPointerExceptions and removes all findViewById() calls, reducing boilerplate significantly."},
          {id:"d4",type:"mcq",text:"The correct data flow direction in Android MVVM is:",options:["View → Repository → ViewModel → Network","View (observes) ← ViewModel ← Repository ← Local DB / Remote API","Repository → View → ViewModel → Database","Network → ViewModel → View → Repository"],answer:1,explanation:"MVVM: View observes ViewModel (via StateFlow). ViewModel calls Repository. Repository coordinates Room (local) and Firebase (remote). View never communicates directly with Repository."},
          {id:"d5",type:"fill",text:"The Jetpack library providing compile-time SQL verification and reactive Flow<List<T>> responses is called ___.",answer:"Room",explanation:"Room: @Entity (data class → table), @Dao (interface with @Query), @Database (registry). Returning Flow<List<T>> enables automatic UI updates when underlying data changes."},
          {id:"d6",type:"mcq",text:"CameraX STRATEGY_KEEP_ONLY_LATEST means:",options:["All frames are queued in order","Only the most recent unprocessed frame is kept; older frames are dropped","Frames are stored to disk for batch processing","Analysis runs on the main thread"],answer:1,explanation:"When the ML analyser is busy, STRATEGY_KEEP_ONLY_LATEST discards queued frames and keeps only the newest. Prevents backlog accumulation in real-time barcode scanning applications."},
          {id:"d7",type:"truefalse",text:"ML Kit Barcode Scanning requires an internet connection to decode barcodes.",answer:false,explanation:"ML Kit Barcode Scanning is fully on-device. All decoding is local — no network request is made. Returns the raw barcode string (QR, EAN-13, Code 128, etc.) from the InputImage."},
          {id:"d8",type:"mcq",text:"StateFlow differs from LiveData primarily because:",options:["StateFlow only works on API 26+","StateFlow is Kotlin-coroutines-native, always holds a current value, and uses collect() in lifecycleScope","StateFlow stores data to disk automatically","StateFlow works without a ViewModel"],answer:1,explanation:"StateFlow: hot Flow with current value, Kotlin coroutines native, use collect() in lifecycleScope.launchWhenStarted. LiveData: lifecycle-aware but Java-centric. Prefer StateFlow in modern Kotlin projects."},
          {id:"d9",type:"fill",text:"TF Lite INT8 quantisation converts 32-bit float model weights to 8-bit integers, reducing model size approximately ___ times.",answer:"4",explanation:"INT8 quantisation: FP32 (4 bytes/weight) → INT8 (1 byte/weight) = 4× size reduction (e.g., 8MB → 2MB). Also achieves ~2× inference speedup on CPU. Minimal accuracy loss for classification tasks."},
          {id:"d10",type:"mcq",text:"In Mkulima Jiongeze, the OpenAI API key is never stored in the APK. Requests are proxied through:",options:["Android Keystore","A hardcoded URL in the app","A Firebase Cloud Function that validates the Auth token before calling OpenAI","A shared environment variable"],answer:2,explanation:"Security best practice: API key lives only in Firebase Secret Manager and the Cloud Function. The app authenticates with Firebase Auth, sends its ID token to the Cloud Function, which validates server-side before proxying."},
        ]
      },
      {
        id:"s_firebase", title:"Firebase, ML & Security", icon:"B",
        questions:[
          {id:"b1",type:"definition",term:"Firestore Security Rules",options:["Network firewall settings for Google Cloud","Server-side code evaluated for every Firestore read/write, defining access conditions","UI styling rules stored in Remote Config","Performance thresholds in Firebase Performance Monitor"],answer:1,explanation:"Firestore Security Rules are evaluated server-side — no client code can bypass them. They check auth state, data content, server timestamps, and custom claims to enforce field-level access control."},
          {id:"b2",type:"truefalse",text:"HMAC-SHA256 signed QR codes can be forged by counterfeiters who know only the product ID format.",answer:false,explanation:"HMAC-SHA256 requires BOTH the input data AND the secret key to generate a valid signature. The key lives only in Firebase Secret Manager and the Cloud Function — never exposed to clients or in the APK."},
          {id:"b3",type:"mcq",text:"Firebase Cloud Messaging (FCM) topic-based messaging enables:",options:["Real-time database sync","Broadcasting product recall alerts to all users subscribed to a district topic","SMS authentication","On-device model updates"],answer:1,explanation:"FCM topics: app subscribes to /topics/district_name. When a recall is detected, the backend publishes to that topic. All district subscribers receive the push notification simultaneously."},
          {id:"b4",type:"mcq",text:"Streaming OpenAI API responses via Server-Sent Events primarily improves:",options:["Data security","Battery life","Perceived response speed — users see text appearing in real-time","Offline functionality"],answer:2,explanation:"SSE streaming: first tokens arrive in <500ms, creating a real-time typing effect. On 3G, this feels dramatically faster than waiting 6–8 seconds for the complete response as a single block."},
          {id:"b5",type:"fill",text:"The Firebase service enabling over-the-air TF Lite model updates without a Play Store app update is Firebase ___ ML.",answer:"Remote",explanation:"Firebase Remote ML (ML Model Hosting): upload a new TF Lite model version; devices download it at next app launch or on scheduled check. Enables continuous model improvement without requiring users to update the app."},
          {id:"b6",type:"truefalse",text:"MIT App Inventor is suitable for producing production-ready Play Store builds of Mkulima Jiongeze.",answer:false,explanation:"App Inventor is ideal for rapid prototyping and concept validation with farmers (Weeks 1–2). It lacks ML Kit integration, Firestore Security Rules, CameraX control, and performance needed for Play Store deployment."},
          {id:"b7",type:"mcq",text:"The MVVM architecture pattern stands for:",options:["Model-View-Model-View","Model-View-ViewModel","Multi-Version Management and Validation","Modular Visual Markup Validation"],answer:1,explanation:"MVVM (Model-View-ViewModel): View observes ViewModel, ViewModel calls Repository, Repository coordinates Firebase + Room + ML Kit. Google's recommended Android architecture pattern."},
          {id:"b8",type:"mcq",text:"Which ML Kit API provides on-device OCR to read text from product label images?",options:["Image Labelling API","Object Detection API","Text Recognition API","Smart Reply API"],answer:2,explanation:"ML Kit Text Recognition: on-device OCR that reads printed and handwritten text from camera frames. Used in Mkulima Jiongeze to extract TOSCI registration numbers when barcodes are damaged or missing."},
        ]
      },
    ]
  },
];

const FLASHCARD_DECKS = [
  { id:"fc1", title:"HCI Laws & Formulas", module:"Module 1", color:"#3b82f6", cards:[
    {front:"Fitts's Law",back:"MT = a + b × log₂(2D/W)\nMT = Movement Time\nD = Distance to target centre\nW = Target width\nLarger and closer = faster"},
    {front:"Hick-Hyman Law",back:"RT = b × log₂(n + 1)\nDecision time grows logarithmically\nwith number of choices n\nFewer options = faster decisions"},
    {front:"Miller's Law",back:"STM capacity: 7 ± 2 chunks\nDuration: 15–30 seconds without rehearsal\nBasis for chunking, progressive disclosure,\nand menu length limits"},
    {front:"Power Law of Practice",back:"T = a × N^(−b)\nCompletion time decreases as\na power function of practice trials\nFastest improvement in early trials"},
    {front:"KLM Operator Times",back:"K = 0.2s (keystroke)\nP = 1.1s (pointer movement)\nH = 0.4s (home hands)\nD = 0.9s (drawing)\nM = 1.35s (mental preparation)"},
    {front:"Nielsen Response Time Thresholds",back:"< 0.1s → instantaneous\n0.1–1s → flow maintained\n1–10s → spinner required\n> 10s → progress bar + estimate"},
  ]},
  { id:"fc2", title:"Nielsen's 10 Heuristics", module:"Module 2", color:"#10b981", cards:[
    {front:"H1 — Visibility of System Status",back:"Always keep users informed about what is going on through appropriate feedback within a reasonable time."},
    {front:"H2 — Match with the Real World",back:"Speak the users' language. Use familiar words and concepts rather than system-oriented terminology."},
    {front:"H3 — User Control and Freedom",back:"Support undo and redo. Provide clearly marked emergency exits from unwanted states."},
    {front:"H4 — Consistency and Standards",back:"Users should not wonder whether different words, situations, or actions mean the same thing. Follow platform conventions."},
    {front:"H5 — Error Prevention",back:"Carefully designed interfaces prevent problems from occurring. Confirm before irreversible actions."},
    {front:"H6 — Recognition over Recall",back:"Minimise memory load. Make objects, actions, and options visible. Instructions visible or easily retrievable."},
    {front:"H7 — Flexibility and Efficiency",back:"Accelerators for experts. Allow users to tailor frequent actions. Serve both novice and expert users."},
    {front:"H8 — Aesthetic and Minimalist Design",back:"Remove irrelevant information. Every extra element competes with relevant content and reduces its visibility."},
    {front:"H9 — Help Recover from Errors",back:"Error messages: plain language, precise problem description, constructive solution suggestion."},
    {front:"H10 — Help and Documentation",back:"Provide searchable, task-focused help when necessary. Prefer systems that don't need documentation."},
  ]},
  { id:"fc3", title:"Shneiderman's 8 Golden Rules", module:"Module 2", color:"#8b5cf6", cards:[
    {front:"Rule 1 — Strive for Consistency",back:"Consistent terminology, layout, and action sequences throughout.\nSame words = same meaning.\nSame visual style = same behaviour."},
    {front:"Rule 2 — Enable Shortcuts",back:"Abbreviations, function keys, and macros for frequent users.\nSpeed up expert interactions without changing the novice interface."},
    {front:"Rule 3 — Offer Informative Feedback",back:"Every user action receives appropriate system feedback.\nLarger actions receive more substantial feedback."},
    {front:"Rule 4 — Design for Closure",back:"Group action sequences with a clear beginning, middle, and end.\nCompletion feedback gives a sense of accomplishment."},
    {front:"Rule 5 — Simple Error Handling",back:"Prevent serious errors. If they occur: detect, offer specific recovery instructions. No destructive system states."},
    {front:"Rule 6 — Permit Easy Reversal",back:"Reversible actions reduce anxiety and encourage exploration.\nFor irreversible actions: require explicit multi-step confirmation."},
    {front:"Rule 7 — Internal Locus of Control",back:"Users must feel they initiate actions, not the system.\nAvoid unexpected state changes that take control from the user."},
    {front:"Rule 8 — Reduce STM Load",back:"Display context where it is needed.\nUsers should not need to remember information from one screen to use in another."},
  ]},
  { id:"fc4", title:"Evaluation Methods", module:"Module 3", color:"#ef4444", cards:[
    {front:"Cognitive Walkthrough",back:"Expert method simulating a new user's step-by-step problem-solving.\n4 questions per step:\n1. Correct goal?\n2. Action visible?\n3. Action understood?\n4. Progress evident?"},
    {front:"Heuristic Evaluation",back:"3–5 independent experts inspect against Nielsen's 10 heuristics.\n1 evaluator ≈ 35% found\n5 evaluators ≈ 75–85% found\nSeverity: 0 (none) to 4 (catastrophe)"},
    {front:"Think-Aloud Protocol",back:"Users verbalise thoughts during task performance.\nConcurrent = simultaneous narration\nRetrospective = narration reviewing video\nReveals mental models and decision points"},
    {front:"System Usability Scale (SUS)",back:">80 = Excellent (A)\n68–80 = Good (B)\n51–68 = Below Average (D)\n<51 = Unacceptable (F)\n10 alternating items, rated 1–5"},
    {front:"GOMS / KLM",back:"GOMS: Goals, Operators, Methods, Selection rules\nKLM predicts expert task execution time\nK=0.2s, P=1.1s, H=0.4s, M=1.35s\nUse: task time benchmarking"},
    {front:"Formative vs Summative",back:"Formative: during design → find problems, guide improvement\nSummative: at completion → measure quality\nBoth needed in a full design lifecycle"},
  ]},
  { id:"fc5", title:"Android & Firebase", module:"Module 5", color:"#f59e0b", cards:[
    {front:"MVVM Pattern",back:"View observes ← ViewModel ← Repository ← Room + Firebase\nViewModel survives config changes\nView never touches Repository directly"},
    {front:"StateFlow vs LiveData",back:"StateFlow: Kotlin-native, always has current value, use collect()\nLiveData: lifecycle-aware, Java-friendly, observe()\nPrefer StateFlow in modern Kotlin projects"},
    {front:"CameraX Use Cases",back:"Preview → live viewfinder\nImageAnalysis → per-frame ML (barcode, classification)\nImageCapture → still photos\nAll bound with bindToLifecycle()"},
    {front:"Room Database",back:"@Entity → data class mapped to table\n@Dao → interface with @Query, @Insert, @Delete\n@Database → registry of entities + DAOs\nReturn Flow<List<T>> for reactive UI"},
    {front:"Firestore Security Rules",back:"Evaluated server-side for every read/write\nCheck: request.auth.uid, resource.data, request.time\nNo client code can bypass rules\nEnables field-level write restrictions"},
    {front:"TF Lite INT8 Quantisation",back:"FP32 → INT8 weights\n4× smaller model (8MB → 2MB)\n~2× faster inference on CPU\nMinimal accuracy loss for classification"},
  ]},
  { id:"fc6", title:"XR & Norman's Model", module:"M1 + M4", color:"#0891b2", cards:[
    {front:"Norman's 7-Stage Action Cycle",back:"1. Form Goal\n2. Form Intention\n3. Specify Action\n4. Execute Action\n5. Perceive World State\n6. Interpret State\n7. Evaluate Outcome"},
    {front:"Gulf of Execution",back:"Difficulty knowing HOW to make the system do what you want.\nClosed by: visible affordances, labelled controls, clear action mappings."},
    {front:"Gulf of Evaluation",back:"Difficulty understanding WHAT the system has done.\nClosed by: timely, meaningful, understandable feedback at Stage 5."},
    {front:"Reality-Virtuality Continuum",back:"Real Environment → Augmented Reality → Mixed Reality → Augmented Virtuality → Virtual Reality\nXR = umbrella term for full spectrum (Milgram & Kishino, 1994)"},
    {front:"VR Presence",back:"Presence = Place Illusion + Plausibility Illusion\n<20ms motion-to-photon latency required\n>60fps frame rate\n>90° field of view"},
    {front:"Cybersickness (Sensory Conflict Theory)",back:"Visual system → signals movement (optic flow)\nVestibular system → signals no movement\nConflict → nausea response\nSolution: teleportation, 90fps+, <20ms latency"},
  ]},
];

// ═══════════════════════════════════════════════════════════════════
// APP
// ═══════════════════════════════════════════════════════════════════
export default function App() {
  const [view, setView]           = useState("home");   // home|quiz|result|flashcard|fcresult|scores
  const [activeSection, setAS]    = useState(null);
  const [activeDeck, setAD]       = useState(null);
  const [qIdx, setQIdx]           = useState(0);
  const [chosen, setChosen]       = useState(null);
  const [fillVal, setFill]        = useState("");
  const [revealed, setRevealed]   = useState(false);
  const [log, setLog]             = useState([]);
  const [scores, setScores]       = useState({});
  const [fcIdx, setFcIdx]         = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const [fcTally, setFcTally]     = useState({got:0,review:0});
  const [sideOpen, setSideOpen]   = useState(true);

  const allSections = MODULES.flatMap(m=>m.sections.map(s=>({...s,modColor:m.color,modLabel:m.label,modId:m.id})));
  const totalQs  = MODULES.reduce((a,m)=>a+m.sections.reduce((b,s)=>b+s.questions.length,0),0);
  const totalCards = FLASHCARD_DECKS.reduce((a,d)=>a+d.cards.length,0);
  const totalAttempted = Object.keys(scores).length;
  const grandCorrect = Object.values(scores).reduce((a,v)=>a+v.correct,0);
  const grandTotal   = Object.values(scores).reduce((a,v)=>a+v.total,0);

  const startQuiz = (sec) => {
    setAS(sec); setQIdx(0); setChosen(null); setFill(""); setRevealed(false); setLog([]);
    setView("quiz");
  };
  const startDeck = (deck) => {
    setAD(deck); setFcIdx(0); setFcFlipped(false); setFcTally({got:0,review:0});
    setView("flashcard");
  };

  const curQ = activeSection?.questions[qIdx];

  const commit = (userAns, correct) => {
    setRevealed(true);
    setLog(p=>[...p,{q:curQ,userAns,correct}]);
  };
  const handleMCQ = i => { if(revealed)return; setChosen(i); commit(curQ.options[i], i===curQ.answer); };
  const handleTF  = v => { if(revealed)return; setChosen(v); commit(v?"True":"False", v===curQ.answer); };
  const handleFill= () => {
    if(revealed||!fillVal.trim())return;
    const n=s=>s.trim().toLowerCase().replace(/[^a-z0-9]/g,"");
    commit(fillVal.trim(), n(fillVal)===n(curQ.answer));
  };
  const handleNext = () => {
    const nx = qIdx+1;
    if(nx>=activeSection.questions.length){
      const c=log.filter(l=>l.correct).length;
      setScores(p=>({...p,[activeSection.id]:{correct:c,total:activeSection.questions.length}}));
      setView("result");
    } else {
      setQIdx(nx); setChosen(null); setFill(""); setRevealed(false);
    }
  };
  const advFC = got => {
    setFcTally(p=>got?{...p,got:p.got+1}:{...p,review:p.review+1});
    const nx=fcIdx+1;
    if(nx>=activeDeck.cards.length){ setView("fcresult"); }
    else { setFcIdx(nx); setFcFlipped(false); }
  };

  // ── STYLES ──────────────────────────────────────────────────────
  const CSS = `
    @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Mono:wght@400;500&family=Outfit:wght@300;400;500;600;700;800&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
    ::-webkit-scrollbar{width:5px;} ::-webkit-scrollbar-track{background:#06090f;} ::-webkit-scrollbar-thumb{background:#1a2535;border-radius:3px;}
    body,html{height:100%;background:#06090f;}
    .app{display:flex;flex-direction:column;height:100vh;background:#06090f;color:#d4dff0;font-family:'Outfit',sans-serif;}
    .mono{font-family:'DM Mono',monospace;}
    .serif{font-family:'Instrument Serif',serif;}
    /* LAYOUT */
    .layout{display:flex;flex:1;overflow:hidden;}
    .sidebar{width:270px;min-width:270px;background:#07101e;border-right:1px solid #12243a;display:flex;flex-direction:column;overflow-y:auto;transition:width .25s,min-width .25s;}
    .sidebar.collapsed{width:0;min-width:0;overflow:hidden;}
    .main{flex:1;overflow-y:auto;padding:40px 60px;}
    /* TOPBAR */
    .topbar{height:56px;background:#07101e;border-bottom:1px solid #12243a;display:flex;align-items:center;padding:0 22px;gap:14px;flex-shrink:0;}
    .topbar-title{font-weight:700;font-size:14px;color:#c8d8f0;}
    .topbar-sub{font-size:12px;color:#3a5070;font-family:'DM Mono',monospace;}
    /* SIDEBAR ITEMS */
    .sb-module{padding:16px 18px 6px;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-family:'DM Mono',monospace;color:#2a4060;}
    .sb-item{display:flex;align-items:center;gap:10px;padding:9px 18px;cursor:pointer;font-size:13px;font-weight:500;color:#5a7a9a;transition:background .15s,color .15s;border-left:3px solid transparent;}
    .sb-item:hover{background:#0d1a28;color:#a0c0e0;}
    .sb-item.active{background:#0d1a28;color:#e0eeff;border-left-color:var(--mod-color);}
    .sb-icon{width:22px;height:22px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-family:'DM Mono',monospace;flex-shrink:0;}
    .sb-score{margin-left:auto;font-size:10px;font-family:'DM Mono',monospace;padding:2px 7px;border-radius:10px;}
    .sb-divider{height:1px;background:#0e1e2e;margin:8px 14px;}
    /* BUTTONS */
    .btn{cursor:pointer;border:none;border-radius:10px;font-family:'Outfit',sans-serif;font-weight:700;transition:all .18s;}
    .btn:active{transform:scale(.97);}
    .btn-primary{background:#1a3d6e;color:#7ab4f5;padding:11px 28px;font-size:14px;}
    .btn-primary:hover{background:#1e4880;}
    .btn-ghost{background:#0d1825;color:#4a6a8a;padding:9px 20px;font-size:13px;border:1px solid #12243a;}
    .btn-ghost:hover{border-color:#1e3a5a;color:#7a9abc;}
    .btn-success{background:#042010;color:#4ade80;padding:11px 28px;font-size:14px;border:1.5px solid #16a34a33;}
    .btn-danger{background:#140404;color:#f87171;padding:11px 28px;font-size:14px;border:1.5px solid #dc262633;}
    /* QUESTION OPTIONS */
    .opt{display:flex;align-items:flex-start;gap:14px;padding:15px 20px;border:1.5px solid #12243a;border-radius:12px;margin-bottom:10px;cursor:pointer;background:#08111e;transition:all .15s;font-size:15px;line-height:1.5;}
    .opt:hover:not(.locked){border-color:#1e3a5a;background:#0c1828;}
    .opt.correct{background:#031208!important;border-color:#16a34a!important;color:#4ade80!important;}
    .opt.wrong{background:#120202!important;border-color:#dc2626!important;color:#f87171!important;}
    .opt.dim{opacity:.3!important;}
    .locked{cursor:default;}
    .opt-key{font-family:'DM Mono',monospace;font-size:12px;color:#2a4060;flex-shrink:0;padding-top:1px;min-width:18px;}
    /* TF */
    .tf-wrap{display:flex;gap:14px;margin-top:8px;}
    .tf-btn{flex:1;padding:18px;border-radius:12px;font-size:15px;font-weight:700;font-family:'Outfit',sans-serif;cursor:pointer;border:1.5px solid #12243a;background:#08111e;color:#d4dff0;transition:all .15s;}
    .tf-btn:hover:not(:disabled){border-color:#1e3a5a;background:#0c1828;}
    /* FILL */
    .fill-inp{background:#06090f;border:1.5px solid #12243a;border-radius:10px;color:#d4dff0;font-family:'Outfit',sans-serif;font-size:15px;padding:14px 18px;width:100%;outline:none;transition:border-color .18s;}
    .fill-inp:focus{border-color:#3b82f6;}
    /* EXPLANATION */
    .expl{background:#060e1a;border:1px solid #1a2e4a;border-radius:12px;padding:18px 22px;margin-top:18px;}
    /* FLASHCARD */
    .fc-wrap{perspective:1200px;}
    .fc-inner{transform-style:preserve-3d;transition:transform .55s cubic-bezier(.4,0,.2,1);position:relative;}
    .fc-inner.flipped{transform:rotateY(180deg);}
    .fc-face{backface-visibility:hidden;border-radius:20px;position:absolute;width:100%;top:0;left:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:36px 40px;}
    .fc-back{transform:rotateY(180deg);}
    /* PROGRESS BAR */
    .pbar{height:3px;background:#12243a;border-radius:2px;overflow:hidden;}
    .pfill{height:100%;border-radius:2px;transition:width .4s ease;}
    /* PILL */
    .pill{display:inline-flex;align-items:center;padding:3px 11px;border-radius:20px;font-size:11px;font-weight:600;letter-spacing:.05em;font-family:'DM Mono',monospace;}
    /* GRID */
    .stat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:36px;}
    .stat-card{background:#07101e;border:1px solid #12243a;border-radius:14px;padding:20px 24px;}
    .section-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px;margin-top:14px;}
    .sec-card{background:#07101e;border:1px solid #12243a;border-radius:14px;padding:20px 22px;cursor:pointer;transition:all .18s;position:relative;overflow:hidden;}
    .sec-card:hover{border-color:#1e3050;background:#08131f;}
    .sec-card:active{transform:scale(.99);}
    .fc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;margin-top:14px;}
    .fc-card{background:#07101e;border:1px solid #12243a;border-radius:14px;padding:20px 22px;cursor:pointer;transition:all .18s;position:relative;}
    .fc-card:hover{border-color:#1e3050;background:#08131f;}
    /* RESULTS */
    .result-row{background:#07101e;border:1px solid #12243a;border-radius:12px;padding:16px 20px;margin-bottom:10px;display:flex;align-items:flex-start;gap:14px;}
    .score-circle{width:90px;height:90px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:800;font-family:'DM Mono',monospace;flex-shrink:0;}
    /* ANIMATIONS */
    .fadein{animation:fi .28s ease;} @keyframes fi{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
    .toggle-btn{width:32px;height:32px;border-radius:8px;background:#0d1825;border:1px solid #12243a;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:background .15s;}
    .toggle-btn:hover{background:#12243a;}
    @media(max-width:900px){.main{padding:24px 24px;} .stat-grid{grid-template-columns:repeat(2,1fr);}}
  `;

  const modColorMap = Object.fromEntries(MODULES.map(m=>[m.id,m.color]));

  // ── SIDEBAR ──────────────────────────────────────────────────────
  const Sidebar = () => (
    <div className={`sidebar${sideOpen?"":" collapsed"}`}>
      {/* Overall progress */}
      <div style={{padding:"18px 18px 10px",borderBottom:"1px solid #0e1e2e"}}>
        <div className="mono" style={{fontSize:10,color:"#2a4060",letterSpacing:".14em",marginBottom:8}}>YOUR PROGRESS</div>
        {grandTotal>0 ? (
          <div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
              <span style={{fontSize:12,color:"#5a7a9a"}}>{grandCorrect}/{grandTotal} correct</span>
              <span className="mono" style={{fontSize:12,color:grandCorrect/grandTotal>=.7?"#4ade80":grandCorrect/grandTotal>=.5?"#fbbf24":"#f87171"}}>{Math.round(grandCorrect/grandTotal*100)}%</span>
            </div>
            <div className="pbar"><div className="pfill" style={{width:`${grandCorrect/grandTotal*100}%`,background:grandCorrect/grandTotal>=.7?"#22c55e":grandCorrect/grandTotal>=.5?"#f59e0b":"#ef4444"}}/></div>
          </div>
        ) : <div style={{fontSize:12,color:"#2a4060"}}>No sections attempted yet</div>}
        <button onClick={()=>setView("scores")} className="btn btn-ghost" style={{marginTop:10,width:"100%",padding:"7px",fontSize:12}}>View All Scores</button>
      </div>

      {/* Navigation tree */}
      {MODULES.map(mod=>(
        <div key={mod.id}>
          <div className="sb-module" style={{color:mod.color,opacity:.8}}>{mod.label} — {mod.name}</div>
          {mod.sections.map(sec=>{
            const sc=scores[sec.id];
            const pct=sc?Math.round(sc.correct/sc.total*100):null;
            const isActive=activeSection?.id===sec.id&&(view==="quiz"||view==="result");
            return(
              <div key={sec.id} className={`sb-item${isActive?" active":""}`} style={{"--mod-color":mod.color}} onClick={()=>startQuiz({...sec,modColor:mod.color,modLabel:mod.label,modId:mod.id})}>
                <div className="sb-icon" style={{background:`${mod.color}18`,color:mod.color}}>{sec.icon}</div>
                <span style={{fontSize:12,lineHeight:1.3,flex:1}}>{sec.title}</span>
                {pct!==null && (
                  <span className="sb-score" style={{background:pct>=80?"#021b0a":pct>=60?"#1a1202":"#1b0202",color:pct>=80?"#4ade80":pct>=60?"#fbbf24":"#f87171"}}>{pct}%</span>
                )}
              </div>
            );
          })}
          <div className="sb-divider"/>
          {/* Flashcard decks for this module */}
          {FLASHCARD_DECKS.filter(d=>d.module.includes(mod.label)||d.module.includes(mod.id)).map(deck=>(
            <div key={deck.id} className="sb-item" onClick={()=>startDeck(deck)} style={{opacity:.75}}>
              <div className="sb-icon" style={{background:`${deck.color}18`,color:deck.color,fontSize:8}}>FC</div>
              <span style={{fontSize:11,flex:1}}>{deck.title}</span>
              <span className="mono" style={{fontSize:9,color:"#2a4060"}}>{deck.cards.length}</span>
            </div>
          ))}
          <div style={{height:4}}/>
        </div>
      ))}
    </div>
  );

  // ── TOPBAR ───────────────────────────────────────────────────────
  const TopBar = ({title,sub}) => (
    <div className="topbar">
      <button className="toggle-btn" onClick={()=>setSideOpen(o=>!o)} title="Toggle sidebar">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect y="1" width="14" height="1.5" rx=".75" fill="#4a6a8a"/><rect y="6.25" width="14" height="1.5" rx=".75" fill="#4a6a8a"/><rect y="11.5" width="14" height="1.5" rx=".75" fill="#4a6a8a"/></svg>
      </button>
      <div style={{width:1,height:20,background:"#12243a"}}/>
      <div className="topbar-title">{title}</div>
      {sub&&<><div style={{color:"#1a3050",fontSize:14}}>/</div><div className="topbar-sub">{sub}</div></>}
      <div style={{marginLeft:"auto",display:"flex",gap:10,alignItems:"center"}}>
        {grandTotal>0&&<span className="pill" style={{background:"#0a1a2e",color:"#4a7aaa",border:"1px solid #12243a"}}>{grandCorrect}/{grandTotal} overall</span>}
        <button onClick={()=>setView("home")} className="btn btn-ghost" style={{padding:"6px 14px",fontSize:12}}>Home</button>
      </div>
    </div>
  );

  // ── HOME ─────────────────────────────────────────────────────────
  if(view==="home") return (
    <div className="app">
      <style>{CSS}</style>
      <TopBar title="IS 344 — Human-Computer Interaction" sub="UDSM Exam Revision"/>
      <div className="layout">
        <Sidebar/>
        <div className="main">
          {/* Hero */}
          <div style={{marginBottom:36}}>
            <div className="mono" style={{color:"#2a5080",fontSize:11,letterSpacing:".18em",marginBottom:10}}>UNIVERSITY OF DAR ES SALAAM — DEPT. CS & ENGINEERING</div>
            <h1 className="serif" style={{fontSize:42,color:"#e8f0ff",lineHeight:1.15,marginBottom:10}}>IS 344: Human-Computer<br/><span style={{fontStyle:"italic",color:"#7ab4f5"}}>Interaction</span></h1>
            <p style={{color:"#4a6a8a",fontSize:15,maxWidth:520,lineHeight:1.7}}>Complete exam preparation covering all five modules. Select any topic from the sidebar or below to begin a quiz. All scores are saved for this session.</p>
          </div>

          {/* Stats */}
          <div className="stat-grid">
            {[["Topics",MODULES.reduce((a,m)=>a+m.sections.length,0),"#3b82f6"],["Questions",totalQs,"#10b981"],["Flashcard Decks",FLASHCARD_DECKS.length,"#8b5cf6"],["Cards",totalCards,"#f59e0b"]].map(([l,v,c])=>(
              <div key={l} className="stat-card">
                <div className="mono" style={{fontSize:28,fontWeight:600,color:c}}>{v}</div>
                <div style={{fontSize:12,color:"#3a5070",marginTop:3}}>{l}</div>
              </div>
            ))}
          </div>

          {/* Session banner */}
          {totalAttempted>0&&(
            <div style={{background:"#07101e",border:"1px solid #1a2e4a",borderRadius:14,padding:"18px 24px",marginBottom:32,display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,flexWrap:"wrap"}}>
              <div>
                <div className="mono" style={{fontSize:10,color:"#3b82f6",letterSpacing:".1em",marginBottom:4}}>SESSION IN PROGRESS</div>
                <div style={{fontWeight:700,fontSize:16}}>{grandCorrect} / {grandTotal} correct &nbsp;·&nbsp; {totalAttempted} section{totalAttempted>1?"s":""} completed</div>
              </div>
              <button onClick={()=>setView("scores")} className="btn btn-primary">View All Scores</button>
            </div>
          )}

          {/* Modules */}
          {MODULES.map(mod=>(
            <div key={mod.id} style={{marginBottom:36}}>
              <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:16}}>
                <div style={{width:4,height:28,background:mod.color,borderRadius:2}}/>
                <div>
                  <div className="mono" style={{fontSize:10,color:mod.color,letterSpacing:".12em",opacity:.8}}>{mod.label}</div>
                  <div style={{fontSize:17,fontWeight:700,color:"#c8d8f0"}}>{mod.name}</div>
                </div>
                <div style={{height:1,flex:1,background:"#0e1e2e",marginLeft:8}}/>
              </div>
              <div className="section-grid">
                {mod.sections.map(sec=>{
                  const sc=scores[sec.id];
                  const pct=sc?Math.round(sc.correct/sc.total*100):null;
                  return(
                    <div key={sec.id} className="sec-card" onClick={()=>startQuiz({...sec,modColor:mod.color,modLabel:mod.label,modId:mod.id})}>
                      <div style={{position:"absolute",top:0,left:0,bottom:0,width:4,background:mod.color,borderRadius:"14px 0 0 14px"}}/>
                      <div style={{paddingLeft:10}}>
                        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                          <div style={{width:28,height:28,borderRadius:8,background:`${mod.color}18`,color:mod.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,fontFamily:"DM Mono"}}>
                            {sec.icon}
                          </div>
                          <span className="mono" style={{fontSize:10,color:"#2a4060"}}>{sec.questions.length} questions</span>
                        </div>
                        <div style={{fontSize:14,fontWeight:700,color:"#c8d8f0",lineHeight:1.35,marginBottom:6}}>{sec.title}</div>
                        {pct!==null?(
                          <span className="pill" style={{background:pct>=80?"#021b0a":pct>=60?"#1a1202":"#1b0202",color:pct>=80?"#4ade80":pct>=60?"#fbbf24":"#f87171",border:"none",fontSize:12,padding:"4px 12px"}}>
                            {pct}% — {sc.correct}/{sc.total}
                          </span>
                        ):(
                          <span style={{fontSize:12,color:"#2a4060"}}>Not attempted</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Flashcard decks */}
          <div style={{height:1,background:"#0e1e2e",margin:"8px 0 28px"}}/>
          <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:16}}>
            <div style={{width:4,height:28,background:"#e2c04a",borderRadius:2}}/>
            <div style={{fontSize:17,fontWeight:700,color:"#c8d8f0"}}>Flashcard Decks</div>
            <div style={{height:1,flex:1,background:"#0e1e2e",marginLeft:8}}/>
          </div>
          <div className="fc-grid">
            {FLASHCARD_DECKS.map(deck=>(
              <div key={deck.id} className="fc-card" onClick={()=>startDeck(deck)}>
                <div style={{position:"absolute",top:0,left:0,bottom:0,width:4,background:deck.color,borderRadius:"14px 0 0 14px"}}/>
                <div style={{paddingLeft:10}}>
                  <div className="mono" style={{fontSize:9,color:"#2a4060",letterSpacing:".12em",marginBottom:6,textTransform:"uppercase"}}>{deck.module}</div>
                  <div style={{fontSize:14,fontWeight:700,color:"#c8d8f0",marginBottom:4,lineHeight:1.3}}>{deck.title}</div>
                  <div className="mono" style={{fontSize:10,color:"#2a4060"}}>{deck.cards.length} cards</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{height:40}}/>
        </div>
      </div>
    </div>
  );

  // ── QUIZ ─────────────────────────────────────────────────────────
  if(view==="quiz"&&curQ){
    const pct=((qIdx+(revealed?1:0))/activeSection.questions.length)*100;
    const typeInfo={mcq:["MCQ","#3b82f6"],truefalse:["True / False","#8b5cf6"],fill:["Fill in the Blank","#f59e0b"],definition:["Definition","#10b981"]};
    const [tLabel,tColor]=typeInfo[curQ.type]||["Question","#3b82f6"];
    const lastLog=log[log.length-1];
    return(
      <div className="app">
        <style>{CSS}</style>
        <TopBar title={activeSection.title} sub={`${activeSection.modLabel} · Q${qIdx+1}/${activeSection.questions.length}`}/>
        <div className="layout">
          <Sidebar/>
          <div className="main fadein">
            {/* Progress */}
            <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:28}}>
              <div style={{flex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                  <div className="mono" style={{fontSize:11,color:"#2a4060"}}>Question {qIdx+1} of {activeSection.questions.length}</div>
                  <div className="mono" style={{fontSize:11,color:"#2a4060"}}>{Math.round(pct)}%</div>
                </div>
                <div className="pbar"><div className="pfill" style={{width:`${pct}%`,background:activeSection.modColor}}/></div>
              </div>
            </div>

            {/* Question card */}
            <div style={{background:"#07101e",border:"1px solid #12243a",borderRadius:18,padding:"36px 40px",maxWidth:860}}>
              <div style={{display:"flex",gap:10,marginBottom:24,alignItems:"center"}}>
                <span className="pill" style={{background:`${tColor}18`,color:tColor,border:`1px solid ${tColor}33`,fontSize:12,padding:"4px 12px"}}>{tLabel}</span>
              </div>

              {curQ.type==="definition"?(
                <div style={{marginBottom:28}}>
                  <div className="mono" style={{fontSize:11,color:"#2a4060",letterSpacing:".1em",marginBottom:10}}>DEFINE THE TERM:</div>
                  <div className="serif" style={{fontSize:30,color:"#f0f6ff",marginBottom:6,lineHeight:1.2}}>{curQ.term}</div>
                  <div style={{color:"#2a4060",fontSize:14}}>Select the most accurate definition below.</div>
                </div>
              ):(
                <div style={{fontSize:19,fontWeight:600,color:"#dce8fc",lineHeight:1.65,marginBottom:28}}>{curQ.text}</div>
              )}

              {/* MCQ / Definition */}
              {(curQ.type==="mcq"||curQ.type==="definition")&&curQ.options.map((opt,i)=>{
                let cls="opt";
                if(revealed){
                  cls+=" locked";
                  if(i===curQ.answer) cls+=" correct";
                  else if(i===chosen) cls+=" wrong";
                  else cls+=" dim";
                }
                return(
                  <div key={i} className={cls} onClick={()=>handleMCQ(i)}>
                    <span className="opt-key">{String.fromCharCode(65+i)}.</span>
                    <span>{opt}</span>
                  </div>
                );
              })}

              {/* True / False */}
              {curQ.type==="truefalse"&&(
                <div className="tf-wrap">
                  {[true,false].map(val=>{
                    let bg="#08111e",bc="#12243a",col="#d4dff0";
                    if(revealed){
                      if(val===curQ.answer){bg="#031208";bc="#16a34a";col="#4ade80";}
                      else if(val===chosen){bg="#120202";bc="#dc2626";col="#f87171";}
                      else{bg="#06090f";col="#1a3050";}
                    }
                    return<button key={String(val)} className="tf-btn" disabled={revealed} onClick={()=>handleTF(val)} style={{background:bg,borderColor:bc,color:col}}>{val?"True":"False"}</button>;
                  })}
                </div>
              )}

              {/* Fill */}
              {curQ.type==="fill"&&(
                <div>
                  <input className="fill-inp" value={fillVal} disabled={revealed} onChange={e=>setFill(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleFill()} placeholder="Type your answer and press Enter…" autoFocus/>
                  {!revealed&&<button onClick={handleFill} className="btn btn-primary" style={{marginTop:14}}>Submit Answer</button>}
                  {revealed&&(
                    <div style={{display:"flex",gap:10,marginTop:14,flexWrap:"wrap"}}>
                      <span className="pill" style={{background:lastLog?.correct?"#021b0a":"#1b0202",color:lastLog?.correct?"#4ade80":"#f87171",fontSize:13,padding:"5px 14px"}}>Your answer: {fillVal}</span>
                      {!lastLog?.correct&&<span className="pill" style={{background:"#021b0a",color:"#4ade80",fontSize:13,padding:"5px 14px"}}>Correct: {curQ.answer}</span>}
                    </div>
                  )}
                </div>
              )}

              {/* Explanation */}
              {revealed&&(
                <div className="expl fadein">
                  <div className="mono" style={{fontSize:10,color:"#3b82f6",letterSpacing:".1em",marginBottom:8}}>EXPLANATION</div>
                  <div style={{fontSize:15,color:"#7a9abc",lineHeight:1.75}}>{curQ.explanation}</div>
                </div>
              )}

              {/* Result & Next */}
              {revealed&&(
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:24,gap:14,flexWrap:"wrap"}}>
                  <span className="pill" style={{background:lastLog?.correct?"#021b0a":"#1b0202",color:lastLog?.correct?"#4ade80":"#f87171",border:`1px solid ${lastLog?.correct?"#16a34a33":"#dc262633"}`,fontSize:14,padding:"6px 16px"}}>
                    {lastLog?.correct?"Correct":"Incorrect"}
                  </span>
                  <button onClick={handleNext} className="btn btn-primary" style={{background:activeSection.modColor+"cc",minWidth:160}}>
                    {qIdx+1>=activeSection.questions.length?"View Results →":"Next Question →"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── RESULTS ───────────────────────────────────────────────────────
  if(view==="result"&&activeSection){
    const sc=scores[activeSection.id]||{correct:0,total:0};
    const pct=Math.round(sc.correct/sc.total*100);
    const grade=pct>=90?"A":pct>=80?"B":pct>=70?"C":pct>=60?"D":"F";
    const gc=pct>=70?"#22c55e":pct>=50?"#f59e0b":"#ef4444";
    return(
      <div className="app">
        <style>{CSS}</style>
        <TopBar title="Section Results" sub={activeSection.title}/>
        <div className="layout">
          <Sidebar/>
          <div className="main fadein">
            {/* Score summary */}
            <div style={{background:"#07101e",border:"1px solid #12243a",borderRadius:18,padding:"36px 40px",marginBottom:28,maxWidth:860}}>
              <div style={{display:"flex",gap:28,alignItems:"center",marginBottom:24,flexWrap:"wrap"}}>
                <div className="score-circle" style={{border:`4px solid ${gc}`,color:gc,background:`${gc}12`}}>
                  {grade}
                </div>
                <div>
                  <div style={{fontSize:32,fontWeight:800,color:"#e8f0ff"}}>{pct}%</div>
                  <div style={{color:"#4a6a8a",fontSize:15,marginTop:4}}>{sc.correct} correct out of {sc.total} questions</div>
                  <div style={{display:"flex",gap:10,marginTop:14,flexWrap:"wrap"}}>
                    <button onClick={()=>startQuiz(activeSection)} className="btn btn-primary">Retry Section</button>
                    <button onClick={()=>setView("home")} className="btn btn-ghost">All Topics</button>
                    <button onClick={()=>setView("scores")} className="btn btn-ghost">All Scores</button>
                  </div>
                </div>
              </div>
              {/* Mini progress bar */}
              <div>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                  <span style={{fontSize:12,color:"#3a5070"}}>{sc.correct} correct</span>
                  <span style={{fontSize:12,color:"#3a5070"}}>{sc.total-sc.correct} incorrect</span>
                </div>
                <div className="pbar" style={{height:6}}><div className="pfill" style={{width:`${pct}%`,background:gc}}/></div>
              </div>
            </div>

            {/* All answers */}
            <div className="mono" style={{fontSize:11,color:"#2a4060",letterSpacing:".12em",marginBottom:14}}>FULL REVIEW — ALL {log.length} QUESTIONS</div>
            {log.map((entry,i)=>(
              <div key={i} className="result-row fadein" style={{borderColor:entry.correct?"#16a34a18":"#dc262618",background:entry.correct?"#030d06":"#0f0202"}}>
                <div className="mono" style={{fontSize:18,fontWeight:700,color:entry.correct?"#4ade80":"#f87171",flexShrink:0,marginTop:2}}>
                  {entry.correct?"+":"−"}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,color:"#b0c8e8",lineHeight:1.55,marginBottom:6}}>{entry.q.text||entry.q.term}</div>
                  <div style={{fontSize:13,color:entry.correct?"#4ade80":"#f87171",marginBottom:entry.correct?0:4}}>
                    Your answer: <strong>{entry.userAns}</strong>
                  </div>
                  {!entry.correct&&(
                    <div style={{fontSize:13,color:"#4ade80",marginBottom:4}}>
                      Correct: <strong>{entry.q.type==="mcq"||entry.q.type==="definition"?entry.q.options[entry.q.answer]:entry.q.type==="truefalse"?(entry.q.answer?"True":"False"):entry.q.answer}</strong>
                    </div>
                  )}
                  {entry.q.explanation&&<div style={{fontSize:12,color:"#3a5a7a",marginTop:6,lineHeight:1.6,borderTop:"1px solid #0e1e2e",paddingTop:8}}>{entry.q.explanation}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── FLASHCARD ─────────────────────────────────────────────────────
  if(view==="flashcard"&&activeDeck){
    const card=activeDeck.cards[fcIdx];
    const pct=(fcIdx/activeDeck.cards.length)*100;
    const H=300;
    return(
      <div className="app">
        <style>{CSS}</style>
        <TopBar title={activeDeck.title} sub={`Card ${fcIdx+1} of ${activeDeck.cards.length}`}/>
        <div className="layout">
          <Sidebar/>
          <div className="main fadein">
            <div style={{maxWidth:700}}>
              {/* Progress */}
              <div style={{marginBottom:28}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                  <div className="mono" style={{fontSize:11,color:"#2a4060"}}>Card {fcIdx+1} of {activeDeck.cards.length}</div>
                  <div style={{display:"flex",gap:18}}>
                    <span className="mono" style={{fontSize:11,color:"#4ade80"}}>Got it: {fcTally.got}</span>
                    <span className="mono" style={{fontSize:11,color:"#f87171"}}>Review: {fcTally.review}</span>
                  </div>
                </div>
                <div className="pbar"><div className="pfill" style={{width:`${pct}%`,background:activeDeck.color}}/></div>
              </div>

              <div className="mono" style={{fontSize:11,color:"#2a4060",letterSpacing:".12em",textAlign:"center",marginBottom:20}}>CLICK CARD TO REVEAL ANSWER</div>

              {/* Card */}
              <div className="fc-wrap" style={{height:H,marginBottom:28}} onClick={()=>setFcFlipped(f=>!f)}>
                <div className={`fc-inner${fcFlipped?" flipped":""}`} style={{height:H}}>
                  <div className="fc-face" style={{height:H,background:`linear-gradient(135deg,${activeDeck.color}14,#07101e)`,border:`1.5px solid ${activeDeck.color}28`,cursor:"pointer"}}>
                    <div className="mono" style={{fontSize:10,color:activeDeck.color,letterSpacing:".14em",marginBottom:20}}>TERM / CONCEPT</div>
                    <div className="serif" style={{fontSize:26,color:"#f0f6ff",textAlign:"center",lineHeight:1.3}}>{card.front}</div>
                    <div className="mono" style={{fontSize:10,color:"#1a3050",marginTop:20}}>CLICK TO FLIP</div>
                  </div>
                  <div className="fc-face fc-back" style={{height:H,background:"#030f06",border:"1.5px solid #16a34a28",cursor:"pointer"}}>
                    <div className="mono" style={{fontSize:10,color:"#16a34a",letterSpacing:".14em",marginBottom:16}}>ANSWER</div>
                    <div style={{fontSize:14,color:"#90c898",textAlign:"center",lineHeight:1.75,whiteSpace:"pre-line",maxWidth:500}}>{card.back}</div>
                  </div>
                </div>
              </div>

              {fcFlipped?(
                <div style={{display:"flex",gap:14}}>
                  <button onClick={()=>advFC(false)} className="btn btn-danger" style={{flex:1,padding:"16px",fontSize:15}}>Needs Review</button>
                  <button onClick={()=>advFC(true)} className="btn btn-success" style={{flex:1,padding:"16px",fontSize:15}}>Got It</button>
                </div>
              ):<div style={{height:56}}/>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── FC RESULT ─────────────────────────────────────────────────────
  if(view==="fcresult"&&activeDeck){
    const pct=Math.round(fcTally.got/activeDeck.cards.length*100);
    return(
      <div className="app">
        <style>{CSS}</style>
        <TopBar title="Flashcard Results" sub={activeDeck.title}/>
        <div className="layout">
          <Sidebar/>
          <div className="main fadein" style={{display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div style={{textAlign:"center",maxWidth:500}}>
              <div className="serif" style={{fontSize:80,color:pct>=80?"#22c55e":"#f59e0b",lineHeight:1}}>{pct}<span style={{fontSize:40}}>%</span></div>
              <div style={{fontSize:22,fontWeight:800,color:"#e8f0ff",margin:"12px 0 6px"}}>Deck Complete</div>
              <div style={{color:"#4a6a8a",marginBottom:32}}>{activeDeck.title}</div>
              <div style={{display:"flex",gap:16,justifyContent:"center",marginBottom:32}}>
                <div style={{background:"#021b0a",border:"1px solid #16a34a33",borderRadius:14,padding:"18px 32px"}}>
                  <div className="mono" style={{fontSize:30,color:"#4ade80",fontWeight:600}}>{fcTally.got}</div>
                  <div style={{fontSize:12,color:"#2a5a3a",marginTop:4}}>Got It</div>
                </div>
                <div style={{background:"#1b0202",border:"1px solid #dc262633",borderRadius:14,padding:"18px 32px"}}>
                  <div className="mono" style={{fontSize:30,color:"#f87171",fontWeight:600}}>{fcTally.review}</div>
                  <div style={{fontSize:12,color:"#5a2a2a",marginTop:4}}>Needs Review</div>
                </div>
              </div>
              <div style={{display:"flex",gap:12,justifyContent:"center"}}>
                <button onClick={()=>startDeck(activeDeck)} className="btn btn-primary">Restart Deck</button>
                <button onClick={()=>setView("home")} className="btn btn-ghost">All Decks</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── SCORES ───────────────────────────────────────────────────────
  if(view==="scores"){
    return(
      <div className="app">
        <style>{CSS}</style>
        <TopBar title="All Section Scores" sub="Session Overview"/>
        <div className="layout">
          <Sidebar/>
          <div className="main fadein">
            {grandTotal>0&&(
              <div style={{background:"#07101e",border:"1px solid #12243a",borderRadius:18,padding:"28px 36px",marginBottom:32,display:"flex",gap:28,alignItems:"center",maxWidth:860,flexWrap:"wrap"}}>
                <div className="score-circle" style={{border:`4px solid ${grandCorrect/grandTotal>=.8?"#22c55e":grandCorrect/grandTotal>=.6?"#f59e0b":"#ef4444"}`,color:grandCorrect/grandTotal>=.8?"#22c55e":grandCorrect/grandTotal>=.6?"#f59e0b":"#ef4444",background:`${grandCorrect/grandTotal>=.8?"#22c55e":grandCorrect/grandTotal>=.6?"#f59e0b":"#ef4444"}12`,fontSize:22}}>
                  {Math.round(grandCorrect/grandTotal*100)}%
                </div>
                <div>
                  <div style={{fontSize:26,fontWeight:800,color:"#e8f0ff"}}>{grandCorrect} / {grandTotal} correct</div>
                  <div style={{color:"#4a6a8a",fontSize:14,marginTop:4}}>{totalAttempted} of {MODULES.reduce((a,m)=>a+m.sections.length,0)} sections attempted</div>
                </div>
              </div>
            )}
            {!grandTotal&&<div style={{color:"#2a4060",fontSize:16,marginBottom:28}}>No sections attempted yet. Start a quiz from the sidebar or home screen.</div>}

            {MODULES.map(mod=>(
              <div key={mod.id} style={{marginBottom:28,maxWidth:860}}>
                <div className="mono" style={{fontSize:11,color:mod.color,letterSpacing:".12em",marginBottom:12,opacity:.8}}>{mod.label} — {mod.name}</div>
                {mod.sections.map(sec=>{
                  const sc=scores[sec.id];
                  const pct=sc?Math.round(sc.correct/sc.total*100):null;
                  return(
                    <div key={sec.id} style={{background:"#07101e",border:"1px solid #12243a",borderRadius:12,padding:"15px 20px",marginBottom:8,display:"flex",alignItems:"center",gap:14}}>
                      <div style={{width:3,height:36,background:mod.color,borderRadius:2,flexShrink:0}}/>
                      <div style={{flex:1}}>
                        <div style={{fontSize:14,fontWeight:700,color:"#b0c8e8"}}>{sec.title}</div>
                        <div className="mono" style={{fontSize:10,color:"#2a4060"}}>{sec.questions.length} questions</div>
                      </div>
                      {pct!==null?(
                        <div style={{textAlign:"right",marginRight:12}}>
                          <div className="mono" style={{fontSize:20,fontWeight:600,color:pct>=80?"#4ade80":pct>=60?"#fbbf24":"#f87171"}}>{pct}%</div>
                          <div className="mono" style={{fontSize:10,color:"#2a4060"}}>{sc.correct}/{sc.total}</div>
                        </div>
                      ):<span className="mono" style={{fontSize:11,color:"#1a3050",marginRight:12}}>Not attempted</span>}
                      <button onClick={()=>startQuiz({...sec,modColor:mod.color,modLabel:mod.label,modId:mod.id})} className="btn btn-ghost" style={{padding:"7px 16px",fontSize:12}}>
                        {pct!==null?"Retry":"Start"}
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return <div className="app"><style>{CSS}</style></div>;
}