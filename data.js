window.EDUDATA = {
  principles: [
    ['Purpose before collection','Name the decision, users and feasible action before selecting evidence.'],
    ['Educational value','Reuse or collect information only when it can improve a defined process.'],
    ['Minimum necessary detail','Prefer existing aggregates; justify personal or sensitive processing.'],
    ['Human responsibility','A named person or body owns interpretation, action and follow-up.'],
    ['Common meaning, visible difference','Use shared definitions and disclose national differences.'],
    ['Quality for the decision','Assess fitness against the intended use, not an abstract score.'],
    ['Privacy and security by design','Plan authority, access, retention, security and disclosure control early.'],
    ['Equity and accessibility','Test exclusion, bias, usability and burden.'],
    ['Collect once, reuse carefully','Reduce duplication without assuming automatic purpose compatibility.'],
    ['Review and retire','Revise or stop indicators that create burden without useful action.']
  ],
  core: [
    {domain:'Students', concept:'Enrolment / study status', status:'Core–Ready', representation:'Aggregated counts and rates by ISCED level and school year.'},
    {domain:'Students', concept:'Attendance / absence', status:'Core–Ready', representation:'Aggregated rate with a common reference period and defined authorised absence.'},
    {domain:'Performance', concept:'Progression, completion and repetition', status:'Core–Conditional', representation:'Cohort-based aggregates; requires harmonised rules.'},
    {domain:'Performance', concept:'Assessment / examination outcomes', status:'Core–Conditional', representation:'Contextual aggregate distributions; no pooled ranking without equivalence.'},
    {domain:'Teachers', concept:'Workforce profile and assignment', status:'Core–Ready', representation:'Aggregated counts by role, status, qualification and workload band.'},
    {domain:'Teachers', concept:'Professional-development participation', status:'Core–Ready', representation:'Participation rate, topic, duration band and reference period.'},
    {domain:'Teachers', concept:'Digital competence / readiness', status:'Core–Conditional', representation:'Framework, instrument, method and evidence level must be recorded.'},
    {domain:'Infrastructure', concept:'Functional device availability', status:'Core–Ready', representation:'Functional devices against an agreed learner or teaching-space denominator.'},
    {domain:'Infrastructure', concept:'Connectivity', status:'Core–Ready', representation:'Availability plus clearly identified service-quality measure.'},
    {domain:'Infrastructure', concept:'Technical support / maintenance capacity', status:'Core–Conditional', representation:'Support model, response time and backlog band.'}
  ],
  extensions: [
    {country:'Greece', title:'Infrastructure and administrative flows', text:'Granular ICT asset lifecycle; cross-system administrative data-flow mapping; learner digital-competence availability study.', status:'IEP-confirmed direction; exact system access and public aggregation remain to be validated.'},
    {country:'Cyprus', title:'eDEA and school improvement evidence', text:'eDEA enrolment, school self-evaluation and teacher professional-development records, with equipment-management and platform-use case studies.', status:'eDEA themes confirmed; fields, maturity and governance require validation.'},
    {country:'Romania', title:'Equity, early support and cybersecurity', text:'Socioeconomic and rural–urban context; aggregated learning-support/SEN status; MATE early-support indicators; examination/progression mapping; infrastructure disparities; cybersecurity incident metadata; interoperability-gap case study.', status:'Themes and relevant systems confirmed in written ISJ Argeș feedback; exact fields, source authorities, legal acts, access, quality and comparability remain pending record-level validation.'},
    {country:'Finland', title:'Readiness, wellbeing and municipal data', text:'OPEKA, ROPEKA, technostress/digital wellbeing, KOSKI/Vipunen and municipal resource or support data.', status:'Confirmed in available Finnish feedback; local access and comparability require validation.'}
  ],
  scenarios: [
    {id:'SC-01', title:'Target teacher digital professional development', intro:'A school or provider may know that staff need support without knowing which capability should be prioritised. The scenario uses development-oriented evidence rather than individual performance ranking.', question:'Which capabilities should the next professional-development cycle address?', evidence:'Training participation; teacher competence/confidence; pedagogical use; support; relevant infrastructure.', action:'Select one or two priorities, combine training with peer support and remove infrastructure barriers.', outcomes:'Participation, applied practice, aggregate confidence/support needs, relevance and remaining barriers.', safeguard:'No individual ranking or performance management; self-assessment is development-oriented.'},
    {id:'SC-02', title:'Allocate devices, connectivity and technical support equitably', intro:'Investment should respond to an identified teaching or access barrier, not simply to equipment counts. The scenario combines functional availability, support capacity and educational purpose.', question:'Which investment or maintenance action should be funded first?', evidence:'Functional devices; connectivity; maintenance backlog; accessibility; actual educational use; budget commitments.', action:'Repair or redeploy first, then invest against a documented teaching or access barrier.', outcomes:'Reliability, unresolved requests, meaningful access, use for intended purpose and cost per resolved barrier.', safeguard:'Use aggregated need categories; protect accessibility/support information; do not infer disadvantage from logs.'},
    {id:'SC-03', title:'Plan learner digital-competence support', intro:'Competence support begins with curriculum needs and cohort-level evidence. It does not create permanent individual labels or automated intervention assignments.', question:'Which competence area needs more curriculum time or teaching support?', evidence:'Curriculum-linked evidence; DigComp area; participation; access; teacher readiness; learning support.', action:'Integrate targeted activities into ordinary teaching and support the teachers delivering them.', outcomes:'Cohort-level evidence, activity quality, participation, teacher feasibility and remaining gaps.', safeguard:'No automated competence labels or individual intervention assignment; existing evidence first.'},
    {id:'SC-04', title:'Reduce digital exclusion and disengagement through group-level support', intro:'Patterns of absence or disengagement may indicate a school-wide access barrier, but they do not by themselves establish individual risk. The scenario focuses on aggregate support measures and human pastoral processes.', question:'Which school-wide or cohort-level measure addresses an access barrier?', evidence:'Aggregated attendance/participation; support indicators; device/connectivity access; accessibility; progression; current support coverage.', action:'Adjust lending, accessible resources, supported study, technical help, family communication or timetable arrangements.', outcomes:'Aggregate participation, unresolved access requests, continuity, support use and system barriers resolved.', safeguard:'No individual dropout score or automated referral; small-group suppression and human pastoral procedures apply.'},
    {id:'SC-05', title:'Review a digital or AI-supported tool', intro:'Tool adoption is an institutional decision balancing educational value, accessibility, workload, cost, data processing and exit options. This scenario applies the privacy and responsible-AI safeguards.', question:'Should the school retain, expand, replace or decline a tool?', evidence:'Educational purpose; tool inventory; aggregate adoption; user experience; accessibility; cost; data processed; incidents; workload/technostress.', action:'Evaluate against common criteria and retain only where value is shown and risks are manageable.', outcomes:'Educational purpose, usefulness, accessibility, reliability, workload, cost, incidents and governance review completion.', safeguard:'No high-stakes automation, emotion recognition or unreviewed recommendations; require human oversight and an exit plan.'}
  ],
  /* Interactive decision guide (D3.1 Pre-final v0.10: Section 4 / Table 5, Section 8 / Tables 12-29; D3.2 v0.10 Table 2).
     The sixteen combinations are generated as families x levels; the wording below is the approved table text.
     Stage content: Purpose = level.purpose; Data = family.data + family.framework; Sources = sourcesNote + family.sources
     + level.aggregation; Governance = level.coordination + confirm; Safeguards = safeguards; Decision = family.result
     + followUp + finalAuthority. Translated via i18n/src/<lang>.json (data.guide). */
  guide: {
    levels: [
      {id:'SCH', name:'School level', purpose:'Design of an intervention at school level.', coordination:'School principal with appropriate pedagogical support.', aggregation:'Use the lowest necessary level of detail and confirm school-level authority and access.'},
      {id:'REG', name:'Regional level', purpose:'Identification of needs and coordination of regional interventions.', coordination:'Competent regional or local education authority.', aggregation:'Appropriate aggregated data are required for the selected regional level.'},
      {id:'NAT', name:'National level', purpose:'Planning and evaluation of national education policy.', coordination:'Competent national education-policy bodies, such as IEP and the Ministry of Education, Religious Affairs and Sports, within their respective mandates.', aggregation:'Appropriate aggregated data are required for the selected national level.'},
      {id:'EU', name:'European level', purpose:'Comparative mapping of needs and policy monitoring using harmonised indicators.', coordination:'Competent European and national bodies.', aggregation:'Appropriate aggregated and harmonised data are required for the selected European level.'}
    ],
    families: [
      {id:'TPD', name:'Teacher professional development', data:['Digital competences','Previous professional development','Teaching practices','Available support'], sources:['SELFIEforTEACHERS — anonymous aggregated results, where available','Professional-development registers','Questionnaires'], framework:'DigCompEdu / SELFIE', result:'Targeted professional-development plan', oecd:['capacity_building','human_resources','pedagogy','monitoring']},
      {id:'DII', name:'Investment in digital infrastructure', data:['Available equipment','Functional status','Connectivity','Actual use'], sources:['inventory.sch.gr','School census','SELFIE'], framework:'OECD / SELFIE', result:'Documented investment plan', oecd:['infrastructure','funding','governance','monitoring']},
      {id:'DIN', name:'Digital inclusion', data:['Access to devices','Home connectivity','Accessibility needs','Participation in learning'], sources:['School data','Approved needs assessment'], framework:'DigComp / DigCompEdu', result:'Targeted digital-inclusion measures', oecd:['infrastructure','funding','governance','monitoring']},
      {id:'AIT', name:'Introduction of an AI tool', data:['Pedagogical purpose','Data categories','Digital competences','Risks and safeguards'], sources:['Provider documentation','School-level inquiry','Compliance review'], framework:'GDPR / AI governance / DigCompEdu', result:'Documented decision to introduce or not introduce the tool', oecd:['governance','pedagogy','capacity_building','infrastructure','monitoring']}
    ],
    /* Table 5: six fixed stages and their minimum practice */
    stages: [
      {id:'purpose', name:'Purpose', practice:'State the decision purpose for the selected school, regional, national or European level.'},
      {id:'data', name:'Data', practice:'Identify only the indicative data needed for the selected scenario and avoid unnecessary detail.'},
      {id:'sources', name:'Sources', practice:'Identify possible sources, state that access requires confirmation and use appropriate aggregation for the selected level.'},
      {id:'governance', name:'Governance', practice:'Name the proposed coordinating role and confirm responsibilities, access rights and responsibility for validation.'},
      {id:'safeguards', name:'Safeguards', practice:'Apply clear educational purpose, lawfulness and minimisation, quality and comparability checks, privacy protection and human oversight.'},
      {id:'decision', name:'Decision', practice:'Record the result, baseline, intervention, monitoring indicators, review arrangements and the competent final authority.'}
    ],
    sourcesNote:'Indicative sources in Greece; confirmation of access is required.',
    confirm:'Confirm responsibilities, access rights and responsibility for data validation.',
    safeguards:['Clear educational purpose','Lawfulness and data minimisation','Quality and comparability checks','Privacy protection','Human oversight'],
    followUp:'Record the baseline, design the intervention, define monitoring indicators and review the results.',
    finalAuthority:'The final decision belongs to the competent authority.',
    combinationRule:'The sixteen combinations are produced by four scenario families × four governance levels. They are explicit examples, not sixteen separate governance models.',
    /* D3.2 v0.10 Section 2 (p.6) and worked example (Section 6, pp.14-15) */
    recordNote:'Linking a record to a scenario does not confirm access or authorise use of the underlying data.',
    workedExample:{record:'EDU-CORE-INF-001', families:['DII','DIN'],
      text:'Learner-accessible functional device availability is retained as the complete worked example because it directly supports the interactive prototype scenarios for investment in digital infrastructure and digital inclusion at all four governance levels.',
      levelNote:'The same device-availability record may support a school repair decision, regional coordination, national investment planning or European comparison only when the aggregation, definition and quality are suitable for that level.'},
    /* General route "Define another decision" (D3.1 v0.11 Section 4.1 Table 5A, Section 4.2 Table 5B; D3.2 v0.11 Section 1, Table 2A).
       A structured schema: app.js renders the form from it. Field ids and option codes are not translated.
       The user supplies every entry; nothing is suggested, inferred or decided. Entries stay in page memory only. */
    custom: {
      routes: {
        example: {name:'Explore a worked example', text:'Use one of the reviewed EDUDATA examples to see how the six-stage method can be applied at school, regional, national or European level.'},
        custom: {name:'Define another decision', text:'Apply the same six-stage method to another educational-data question that is not represented by the worked examples.'}
      },
      workedRule:'The sixteen combinations are worked examples produced by four scenario families × four governance levels. They demonstrate the general method and do not limit the decisions that may be examined through it.',
      boundary:'A user-defined decision is a local application of the general EDUDATA method. It is not an approved scenario, is not added to the official scenario library, is not nationally validated, is not an approved source mapping, and is not an institutional decision or a legal or compliance approval.',
      privacy:'Use generic descriptions and metadata only. Do not enter learner or teacher names, personal identifiers, special-category personal data, credentials, operational security information or raw learner or teacher records.',
      memory:'Your entries stay in this browser tab only. They are not saved or sent anywhere and are lost when the page is closed or reloaded. Use Print / save as PDF to keep the Decision Record.',
      definitionTitle:'Define the decision',
      definitionText:'Describe the educational decision, select the governance level and identify the responsible decision owner. The guide starts an unfilled six-stage decision record; it does not invent scenario content or an outcome.',
      /* field types: text, area, level (governance-level radios), choice (radio group using an option set), date */
      fields: {
        title:{label:'Decision title', hint:'A short generic name for the decision.'},
        question:{type:'area', label:'What needs to be decided?', hint:'State the decision question.'},
        problem:{type:'area', label:'What educational problem or need is being addressed?'},
        level:{type:'level', label:'Governance level'},
        owner:{label:'Who is expected to own the decision?', hint:'A role or body, not a person’s name.'},
        action:{type:'area', label:'What educational or policy action could result from the decision?'},
        users:{label:'Intended users of the result', hint:'Roles or groups, for example school leadership team or regional planning unit.'},
        concepts:{type:'area', label:'Minimum data concepts required', hint:'List only the concepts the decision actually needs.'},
        population:{label:'Relevant population'},
        unit:{label:'Observation unit', hint:'For example school, class group, region or country.'},
        granularity:{label:'Necessary level of detail or granularity'},
        period:{label:'Reference period'},
        aggregated:{type:'choice', options:'aggregated', label:'Is aggregated information sufficient?'},
        framework:{label:'Relevant educational or policy framework'},
        oecd:{type:'domains', label:'Relevant OECD policy domain or domains', hint:'Select one or more of the seven OECD policy domains. The selection classifies the policy purpose of the decision; it does not confirm a source, access rights, comparability or legal authority.'},
        oecdSupported:{type:'choice', options:'aggregated', label:'Is the selected OECD alignment supported by the evidence?'},
        gapDetails:{type:'area', label:'Describe the evidence gap', hint:'Which concept is missing from the Index and what would be needed.'},
        controller:{label:'Data owner or controller'},
        steward:{label:'Data steward'},
        validator:{label:'Source validator'},
        authorised:{label:'Authorised users'},
        authority:{label:'Competent final authority'},
        approval:{type:'area', label:'Required approval or escalation route'},
        indicators:{type:'area', label:'Monitoring indicators'},
        reviewDate:{type:'date', label:'Review date'},
        conditions:{type:'area', label:'Unresolved conditions', hint:'Anything that must still be confirmed before the competent authority can consider the case.'}
      },
      definition:['title','question','problem','level','owner','action'],
      stages: {
        purpose:{fields:['question','problem','oecd','users','level','owner','action'],
          guidance:'A decision should have a clear educational purpose and a realistic action that could follow.',
          missing:'The decision question and the decision owner have not been defined yet. Please record them; the guide does not fill them in.'},
        data:{fields:['concepts','population','unit','granularity','period','aggregated','framework','oecdSupported'],
          principle:'Use only the minimum information necessary for the stated decision.',
          note:'The guide does not recommend datasets. Any concept you list is your own entry, not a confirmed fact.'},
        sources:{warning:'Listing a source does not confirm access rights or authorise its use.',
          sourceFields:{name:'Source name', type:'Source type', organisation:'Responsible organisation or authority', access:'Access confirmed?', availability:'Availability status', update:'Update frequency', quality:'Known quality limitations', comparability:'Known comparability limitations'},
          indexTitle:'Data Index records (metadata lookup)',
          indexText:'Search the Data Index and select records that may be relevant. This is a metadata lookup only, not access to underlying data.',
          indexNotes:['Worked-example links are illustrative, not exhaustive.','Selecting a record does not confirm access and does not authorise processing.','A record may support another decision only after its relevance and conditions have been checked for that decision.'],
          relevance:'Relevance and conditions checked for this decision?',
          gap:'No suitable Data Index record exists for a required concept',
          gapNote:'Record the evidence gap rather than substituting an unrelated source.'},
        governance:{fields:['controller','steward','validator','authorised','owner','authority','approval'],
          warning:'The website does not determine legal or institutional authority. Responsibilities and access rights must be confirmed by the competent organisation.',
          hint:'Name roles or bodies, not individual people.'},
        safeguards:{items:[
            {id:'purpose', name:'Clear educational purpose'},
            {id:'minimisation', name:'Lawfulness and data minimisation'},
            {id:'aggregation', name:'Appropriate aggregation'},
            {id:'quality', name:'Data quality'},
            {id:'comparability', name:'Comparability'},
            {id:'privacy', name:'Privacy protection'},
            {id:'accessibility', name:'Accessibility and inclusion'},
            {id:'fairness', name:'Fair interpretation'},
            {id:'transparency', name:'Transparency'},
            {id:'oversight', name:'Human oversight'},
            {id:'profiling', name:'Prevention of unsupported profiling or ranking'}],
          notesLabel:'Notes or unresolved conditions',
          triggersLegend:'Does the case involve any of the following?',
          triggers:[
            {id:'personal', name:'Personal data'},
            {id:'sensitive', name:'Sensitive or special-category data'},
            {id:'linkage', name:'Linking datasets'},
            {id:'monitoring', name:'Systematic monitoring'},
            {id:'ai', name:'AI-supported recommendations'},
            {id:'affecting', name:'Decisions that affect individual people'}],
          escalation:'Specialist privacy, legal, ethics or AI review may be required.',
          separate:'This checklist does not replace the EDUDATA privacy and proportionality decision path or any legal approval.',
          separateLink:'Open the privacy and proportionality decision path'},
        decision:{fields:['action','indicators','reviewDate','conditions'],
          recordTitle:'Decision Record',
          recordText:'Generated only from the information entered above. Entries that were not recorded are shown as such.',
          readinessTitle:'Readiness of the Decision Record',
          readinessNote:'These statuses describe the completeness and readiness of the Decision Record. They do not replace the final decision of the competent authority.'}
      },
      options: {
        source:[{id:'confirmed', name:'Confirmed'},{id:'tbc', name:'To be confirmed'},{id:'na', name:'Not available'},{id:'unknown', name:'Unknown'}],
        role:[{id:'confirmed', name:'Confirmed'},{id:'tbc', name:'To be confirmed'},{id:'unknown', name:'Unknown'}],
        safeguard:[{id:'confirmed', name:'Safeguard confirmed'},{id:'action', name:'Requires action'},{id:'unknown', name:'Status unknown'}],
        aggregated:[{id:'yes', name:'Yes'},{id:'no', name:'No'},{id:'unknown', name:'Unknown'}]
      },
      /* Neutral readiness statuses (completeness checks only, see app.js customReadiness) */
      statuses: {
        ready:'Ready for consideration by the competent authority',
        evidence:'Additional evidence required',
        source:'Source validation required',
        governance:'Governance responsibilities must be clarified',
        aggregation:'Safer aggregation or data minimisation required',
        specialist:'Specialist review may be required',
        scope:'Decision scope should be revised'
      },
      record: {
        title:'Decision title', question:'Decision question', purpose:'Educational purpose', oecd:'OECD policy domains', oecdSupported:'OECD alignment supported by the evidence', level:'Governance level', owner:'Decision owner',
        concepts:'Minimum data concepts', sources:'Possible sources', access:'Source-access status', records:'Relevant Data Index records',
        roles:'Governance roles', confirmed:'Confirmed safeguards', unresolved:'Unresolved safeguards', limitations:'Quality or comparability limitations',
        action:'Proposed action or intervention', indicators:'Monitoring indicators', reviewDate:'Review date', conditions:'Unresolved conditions',
        authority:'Competent final authority', gaps:'Evidence gaps', specialist:'Specialist review'
      }
    }
  },
  partners: [
    {
      "short": "IURC",
    "icon": "graduation",
      "name": "Ionian University Research Center",
      "country": "Greece",
      "role": "Leads WP3 and the EDUDATA Model",
      "url": "https://ionio.gr/",
      "summary": "The Ionian University, based in Corfu, Greece, is a public research university with a strong interdisciplinary profile across computer science, humanities, and life sciences.",
      "body": [
        [
          "p",
          "The Ionian University, based in Corfu, Greece, is a public research university with a strong interdisciplinary profile across computer science, humanities, and life sciences. The University participates through the Bioinformatics and Human Electrophysiology Laboratory (BiHELab) of the Department of Informatics, directed by Prof. Panagiotis Vlamos. BiHELab is an established research unit with over 200 peer-reviewed publications and participation in more than 10 EU-funded projects, dedicated to building quantitative, data-driven models for complex human systems."
        ],
        [
          "p",
          "The team has substantial expertise in data science and EEG analysis, developed through years of work on large-scale biomedical and clinical datasets. This includes machine learning and deep learning for heterogeneous, high-volume data, predictive modelling and decision support systems, and the design of AI-driven personalised learning environments. The laboratory also maintains a strong track record in the acquisition, preprocessing, and analysis of EEG signals, including brain network and connectivity analysis, with methods readily transferable from clinical research to the study of attention, cognition, and learning."
        ]
      ]
    },
    {
      "short": "IEP",
    "icon": "landmark",
      "name": "Institute of Educational Policy",
      "country": "Greece",
      "role": "",
      "url": "https://www.iep.edu.gr/",
      "summary": "The Institute of Educational Policy (IEP) is the national scientific body supporting the Greek Ministry of Education in key domains, including curriculum development, teacher professional development, and the evaluation of the education system.",
      "body": [
        [
          "p",
          "The Institute of Educational Policy (IEP) is the national scientific body supporting the Greek Ministry of Education in key domains, including curriculum development, teacher professional development, and the evaluation of the education system. Operating at the intersection of education policy, research, and school practice, IEP plays a central role in shaping national education strategies and facilitating their implementation."
        ],
        [
          "p",
          "The Institute is also responsible for coordinating Greece’s participation in major international educational studies, such as PISA, ICILS, and TALIS, thereby contributing to evidence-based policy development and system improvement. Through these activities, IEP collaborates closely with schools, educators, higher education institutions, international organisations, and policy makers."
        ],
        [
          "p",
          "A key strength of IEP lies in teacher professional development. The Institute has established a national ecosystem supporting the continuous training of over 150,000 teachers across Greece. In parallel, IEP leads large-scale digital education initiatives, including the development of digital curricula, open educational resources, and innovative learning environments. More recently, it has expanded its focus to the integration of artificial intelligence in education, providing tools and training programmes that support both teachers and students."
        ]
      ]
    },
    {
      "short": "CARDET360",
    "icon": "network",
      "name": "CARDET360",
      "country": "Greece",
      "role": "",
      "url": "https://cardet360.com/",
      "summary": "CARDET360 is an independent social innovation organization based in Greece, drawing on the expertise and experience of the internationally recognized CARDET organization (www.cardet.org).",
      "body": [
        [
          "p",
          "CARDET360 is an independent social innovation organization based in Greece, drawing on the expertise and experience of the internationally recognized CARDET organization (www.cardet.org). With strong partnerships with leading institutions such as the European Commission, the United Nations, Microsoft, and Google, CARDET360 is dedicated to empowering individuals and communities both locally and globally."
        ],
        [
          "p",
          "The CARDET360 team excels in designing and implementing innovative initiatives that tackle contemporary challenges. Its focus spans several key areas, including:"
        ],
        [
          "ul",
          [
            "Education & Digital Skills",
            "Digital Transformation & Innovation",
            "Human Rights, Social Inclusion & Youth Empowerment",
            "Green Transition & Sustainable Development",
            "Mental Health & Well-being",
            "Entrepreneurship & Social Change"
          ]
        ],
        [
          "p",
          "CARDET360’s mission is to foster sustainable development and inclusive social change through targeted interventions and educational programs that cater to local needs while maintaining a global perspective."
        ]
      ]
    },
    {
      "short": "CPI",
    "icon": "landmark",
      "name": "Cyprus Pedagogical Institute",
      "country": "Cyprus",
      "role": "",
      "url": "https://www.pi.ac.cy",
      "summary": "The Cyprus Pedagogical Institute is a directorate of the Ministry of Education, Sport and Youth of Cyprus and it comprises of the Departments of Training, Educational Documentation, Educational Technology, the Centre of Educational Research and Evaluation and the Curriculum Development Unit.",
      "body": [
        [
          "p",
          "The Cyprus Pedagogical Institute is a directorate of the Ministry of Education, Sport and Youth of Cyprus and it comprises of the Departments of Training, Educational Documentation, Educational Technology, the Centre of Educational Research and Evaluation and the Curriculum Development Unit."
        ],
        [
          "p",
          "The vision of the Cyprus Pedagogical Institute is to offer continuous professional development to educators, at all levels of education. Moreover, to substantially contribute towards the planning and implementation of the educational policy, taking into consideration literature, research and the priorities set by the Ministry of Education, Sport and Youth, in order to improve the quality of the educational system. The mission of the Cyprus Pedagogical Institute is the design and implementation of continuous professional development of the educators at all levels of education, the setting of a framework for the educators’ competences and the promotion of horizontal issues of educational priority. Thus, it improves the content and effectiveness of the education provided in accordance with the wider international, European and local context. The CPI contributes to policy recommendations for the Ministry. Through research and field work as well as representation in working and expert groups in the European Commission, the CPI is kept informed on the current trends in education. At the same time the CPI has close collaboration with the public and private universities in Cyprus as well as universities and other professional bodies abroad."
        ]
      ]
    },
    {
      "short": "CARDET",
    "icon": "flask",
      "name": "CARDET — Center for the Advancement of Research and Development in Educational Technology",
      "country": "Cyprus",
      "role": "",
      "url": "https://cardet.org/",
      "summary": "CARDET (Center for the Advancement of Research and Development in Educational Technology) is the leading independent research and education Centre in Cyprus, and one of the prominent ones in the Euro-Mediterranean region, dedicated to harnessing the potential of education as a major driver in shaping a better world.",
      "body": [
        [
          "p",
          "CARDET (Center for the Advancement of Research and Development in Educational Technology) is the leading independent research and education Centre in Cyprus, and one of the prominent ones in the Euro-Mediterranean region, dedicated to harnessing the potential of education as a major driver in shaping a better world."
        ]
      ]
    },
    {
      "short": "INNOVADE",
    "icon": "cpu",
      "name": "INNOVADE",
      "country": "Cyprus",
      "role": "Leads the technical development of the Data Index",
      "url": "https://www.innovade.eu/",
      "summary": "INNOVADE is a social innovation organisation with extensive expertise in designing and implementing projects and solutions in diverse settings around the globe.",
      "body": [
        [
          "p",
          "INNOVADE is a social innovation organisation with extensive expertise in designing and implementing projects and solutions in diverse settings around the globe. The team has decades of expertise in implementing over 100 projects in more than 30 countries. Areas of engagement have a primary focus on bringing about positive change in organisations and social systems. Expertise includes Adult Education, Vocational Training, Social Innovation, Social Entrepreneurship, Capacity building and Information and Communications Technology. Its goal is to assist stakeholders in defining and attaining their Strategic Goals and achieving their operational objectives by providing an exceptional level of expert support. INNOVADE works with organisations to help them streamline technological advancements and productivity tools into their processes to ensure that they improve performance, increase productivity and profitability."
        ]
      ]
    },
    {
      "short": "UNSTPB Pitești",
    "icon": "graduation",
      "name": "National University of Science and Technology POLITEHNICA Bucharest — Pitești University Centre",
      "country": "Romania",
      "role": "",
      "url": "https://www.upit.ro",
      "summary": "Pitesti University Center of the National University of Science and Technology POLITEHNICA Bucharest comes from the first higher education school in Pitesti that was founded in 1962 and was called the \"3-year Pedagogical Institute\", with pedagogical specializations in Mathematics, Physics, Biology, Chemistry, Philology and Physical Education and Sport.",
      "body": [
        [
          "p",
          "Pitesti University Center of the National University of Science and Technology POLITEHNICA Bucharest comes from the first higher education school in Pitesti that was founded in 1962 and was called the \"3-year Pedagogical Institute\", with pedagogical specializations in Mathematics, Physics, Biology, Chemistry, Philology and Physical Education and Sport. This was followed by the opening to technical specializations, leading to the establishment of the Institute of Subengineers (1969), united in 1974 under the title of \"Institute of Higher Education\". Subsequently, there were various other forms of organization, at one time being subordinated to the Polytechnic Institute of Bucharest, reaching 1991, when, by Ministerial Order 4894/ 22.03.1991, it received the name of \"University of Pitești\"."
        ],
        [
          "p",
          "By Law 186/2023, based on the merger by merger of the University of Pitesti with the POLITEHNICA University of Bucharest, the National University of Science and Technology POLITEHNICA Bucharest was born, part of the national higher education system."
        ]
      ]
    },
    {
      "short": "ISJ Argeș",
    "icon": "landmark",
      "name": "Argeș County School Inspectorate (Inspectoratul Școlar Județean Argeș)",
      "country": "Romania",
      "role": "",
      "url": "https://isjarges.ro/",
      "summary": "The County School Inspectorate is a regional public authority responsible for coordinating and monitoring the education system across a large and diverse school network.",
      "body": [
        [
          "p",
          "The County School Inspectorate is a regional public authority responsible for coordinating and monitoring the education system across a large and diverse school network. It oversees 175 legal entities and 263 affiliated structures, including 36 private schools, 5 special education institutions, 6 extracurricular centres (Palaces and Clubs), as well as the Teacher Training Centre (CCD) and the County Centre for Educational Resources and Assistance (CJRAE). The system serves 88,646 students, including 25,697 in primary education, supported by 6,174 teachers, of whom 1,326 are primary school teachers, and 705 auxiliary staff, including 89 school librarians. The Inspectorate's core team includes 24 inspectors (13 in the Curriculum and school inspection department and 11 in the Management department), 1 legal adviser, 2 internal auditors, 1 school network reviewers, 10 employees in the economic-administrative department, led by a General Inspector and two Deputy Inspectors."
        ],
        [
          "p",
          "The institution plays a key role in implementing national education policies, supporting teacher professional development, and monitoring student achievement. It has strong experience in coordinating literacy-related activities, including national assessments at primary level and initiatives aimed at improving reading comprehension and basic skills. Through Romania's National Recovery and Resilience Plan (PNRR), schools across Argeș County have been equipped with modern ICT infrastructure, providing a solid digital foundation that supports the adoption of innovative, data-driven approaches to teaching, learning and school management."
        ]
      ]
    },
    {
      "short": "JYU",
    "icon": "graduation",
      "name": "University of Jyväskylä",
      "country": "Finland",
      "role": "",
      "url": "https://www.jyu.fi/en",
      "summary": "The University of Jyväskylä (JYU) has been founded in 1863 and then it was the first Finnish-speaking Teacher Training College (the so-called Teacher Seminary).",
      "body": [
        [
          "p",
          "The University of Jyväskylä (JYU) has been founded in 1863 and then it was the first Finnish-speaking Teacher Training College (the so-called Teacher Seminary). Around 15,000 students are currently enrolled in the degree programs of the university. It is ranked as the fourth largest university in Finland based on Master’s degrees. The University of Jyväskylä has and is participating in a variety of international and national projects mainly in the field of Technology Enhanced Learning. Within these projects, JYU focused on the provision of open learning solutions, collaborative learning, personalized learning and the internationalization and localization of learning activities. Based on a strong pedagogical background, JYU has shaped and conceptualized various learning solutions and activities with different target groups such as professionals, schools and higher educational institutions. Based on these previous experiences, JYU combines high expertise on technology enhanced learning, the assessment and development of soft competences and in particular intercultural competences based on pedagogical models as well as the conceptualization and contextualization of learning scenarios, learning activities and learning solutions."
        ]
      ]
    },
    {
      "short": "Lapunmäen yhtenäiskoulu",
    "icon": "school",
      "name": "Lapunmäen yhtenäiskoulu",
      "country": "Finland",
      "role": "",
      "url": "https://peda.net/konnevesi/ly0",
      "summary": "Lapunmäen Yhtenäiskoulu is a Finnish comprehensive school that provides both primary and lower secondary education.",
      "body": [
        [
          "p",
          "Lapunmäen Yhtenäiskoulu is a Finnish comprehensive school that provides both primary and lower secondary education. The school is committed to supporting students’ holistic growth and learning in a safe, inclusive, and encouraging environment, emphasizing cooperation, modern learning methods, and students’ well-being."
        ]
      ]
    },
    {
      "short": "ALL DIGITAL",
    "icon": "globe",
      "name": "ALL DIGITAL",
      "country": "Belgium",
      "role": "",
      "url": "https://all-digital.org/",
      "summary": "All Digital is a pan-European association based in Brussels, representing more than 100 member organisations that work with 25,000 digital competence centers, providing training and advice to 2.3 million people in Europe every year.",
      "body": [
        [
          "p",
          "All Digital is a pan-European association based in Brussels, representing more than 100 member organisations that work with 25,000 digital competence centers, providing training and advice to 2.3 million people in Europe every year. Its aim is to enable the Europeans without basic digital skills to exploit the opportunities created by digital transformation. All Digital promotes methodologies & certifications, facilitates partnerships among members & stakeholders, organises events and awareness raising campaigns, implements projects and surveys. The association also contributes to EU policy in the fields of skills, employment, social and economic inclusion, social innovation, Digital Single Market by policy papers and targeted communication."
        ]
      ]
    }
  ],
  diagrams: {
    "d31_cycle.png": [
      [
        "1. Frame",
        "Write the decision as a question. Name the decision owner, intended users, affected groups and the actions that are realistically possible. If no action or owner can be named, the process should normally stop here."
      ],
      [
        "2. Check",
        "Confirm the definition, source, quality, update period, access, legal authority, level of aggregation and the burden of collecting the data."
      ],
      [
        "3. Interpret",
        "Read the pattern together with professional knowledge: missing groups, alternative explanations and the limits of any comparison."
      ],
      [
        "4. Act",
        "Choose a proportionate response, record why, assign who implements it and set a review date."
      ],
      [
        "5. Review",
        "Measure outcomes and unintended effects. Then revise the action, or retire the indicator if it no longer helps a decision."
      ],
      [
        "Revise or retire",
        "The cycle loops back: what is learned in the review reshapes the next question, and evidence that adds burden without supporting a decision is dropped."
      ]
    ],
    "d31_architecture.png": [
      [
        "Decision context",
        "Every use starts from a real educational or governance decision, judged on quality, equity and efficiency — not from the dataset that happens to be available."
      ],
      [
        "Evidence",
        "A small Common Data Core shared by all four countries, plus National Extensions for evidence that is useful nationally but not comparable everywhere. Definitions, quality and limitations travel with the data."
      ],
      [
        "People",
        "School leaders, data teams, teachers, learners, technical staff and authorities. People stay responsible for interpretation, approval and follow-up."
      ],
      [
        "Governance",
        "Purpose, roles, validation, access, safeguards and accountability are stated before evidence is interpreted or an action is approved."
      ],
      [
        "Five decision scenarios",
        "Practical, human-led examples: teacher development, infrastructure support, learner digital competence, digital inclusion and the review of digital or AI-supported tools."
      ],
      [
        "Digital Education Data Index",
        "The public catalogue (D3.2). It describes source, format, availability, quality, governance and permitted use. It holds metadata only — never raw personal data."
      ]
    ],
    "d31_privacy.png": [
      [
        "Start with the decision",
        "Name the educational or governance decision first. Data are only considered once there is a clear purpose and someone accountable for the outcome."
      ],
      [
        "Is aggregate information enough?",
        "Use the lowest level of detail that still answers the question. Most school decisions can be supported by counts, rates or anonymous summaries."
      ],
      [
        "Yes: use the safest output",
        "Publish or use only the least detailed safe output, and record its definition, quality and permitted use."
      ],
      [
        "No: justify more detail",
        "Write down why more detailed processing is necessary and proportionate for this specific decision."
      ],
      [
        "Checks before access",
        "Confirm lawful authority, special categories of data, roles, retention, security, a data protection impact assessment (DPIA) where required, and meaningful human review."
      ],
      [
        "Stop if conditions fail",
        "Do not proceed until any unresolved legal, ethical or security condition has been addressed."
      ]
    ],
    "d32_record_structure.png": [
      [
        "EDUDATA Index record",
        "One record describes one education data concept. Its eight metadata groups are connected: a weakness in one affects the others."
      ],
      [
        "Identity and scope",
        "Record ID, concept name, definition, version, status, scope (Common Core or National Extension), country, domain and framework alignment."
      ],
      [
        "Statistical meaning",
        "Population, education level, unit, reference period, aggregation, disaggregation and coding — what the number actually measures."
      ],
      [
        "Source and format",
        "Source system and authority, collection method, update cycle, availability, format, machine readability and interoperability."
      ],
      [
        "Governance and law",
        "Owner, steward, validator, access conditions, personal-data status, legal authority, purpose, permitted uses, retention and controls."
      ],
      [
        "Quality and comparability",
        "Completeness, timeliness, consistency, accuracy, missing data, known gaps, provenance and whether cross-country comparison is valid."
      ],
      [
        "Decision and scenario",
        "Which decision the concept supports, who uses it, which scenario it appears in and how it should be interpreted."
      ],
      [
        "AI boundaries",
        "The AI class (AI0–AI4), allowed and prohibited uses, training eligibility, bias checks, human oversight and approval."
      ],
      [
        "Validation and lifecycle",
        "Review status, validating authority and date, change history, maintainer, next review date and retirement reason."
      ]
    ]
  },
  /* OECD seven-domain structural scaffold (D3.1 v0.13 Section 2.5; D3.2 v0.13 Section 3.1 / Table 5A, controlled vocabulary oecd_policy_domain).
     Codes are not translated; labels come from i18n.js (oecd.<code>). Families and records carry oecd:[...] in document order. */
  oecdDomains: ['governance','pedagogy','infrastructure','capacity_building','human_resources','funding','monitoring'],
  records: [
    {id:'EDU-CORE-STU-001', concept:'Student attendance and absence', scope:'Common Core', country:'Common', domain:'Students', oecd:['monitoring'], definition:'Aggregated count or rate of learner attendance and absence for a defined education level and reference period; identifiable histories are excluded from the public Index.', source:'Administrative / student information systems (SIS)', availability:'Evidence across four countries; calculation alignment pending.', scenarios:['DIN-SCH','DIN-REG','DIN-NAT','DIN-EU'], validation:'Illustrative; national validation not submitted', ai:'AI1 — descriptive only', governance:'Underlying access remains with the authorised source authority; public use is limited to safe metadata and aggregates.', note:'No individual early-warning score, automated sanction or unapproved training.'},
    {id:'EDU-CORE-TEA-001', concept:'Participation in digital professional development', scope:'Common Core', country:'Common', domain:'Teachers', oecd:['capacity_building','human_resources','monitoring'], source:'Professional-development register, personnel system or survey', availability:'Topic and denominator alignment pending.', scenarios:['TPD-SCH','TPD-REG','TPD-NAT','TPD-EU'], validation:'Illustrative or pending', ai:'AI1; no teacher scoring', governance:'Underlying access remains with the authorised source; the public Index contains metadata and safe aggregates only.', note:'No automated teacher-performance evaluation.'},
    {id:'EDU-CORE-INF-001', concept:'Learner-accessible functional device availability', scope:'Common Core', country:'Common', domain:'Infrastructure', oecd:['infrastructure','funding','monitoring'], source:'Asset inventory', availability:'Functional status and denominator alignment pending.', scenarios:['DII-SCH','DII-REG','DII-NAT','DII-EU','DIN-SCH','DIN-REG','DIN-NAT','DIN-EU'], validation:'Illustrative or pending', ai:'AI1; AI2 allocation only with human review', governance:'Underlying access remains with the authorised source; the public Index contains metadata and safe aggregates only.', note:'Allocation support requires an equity review and human approval.'},
    {id:'EDU-CORE-INF-002', concept:'School connectivity availability and adequacy', scope:'Common Core', country:'Common', domain:'Infrastructure', oecd:['infrastructure','funding','monitoring'], source:'Network and infrastructure records', availability:'Adequacy threshold not harmonised.', scenarios:['DII-SCH','DII-REG','DII-NAT','DII-EU','DIN-SCH','DIN-REG','DIN-NAT','DIN-EU'], validation:'Illustrative or pending', ai:'AI1 — descriptive', governance:'Underlying access remains with the authorised source; the public Index contains metadata and safe aggregates only.', note:'Availability is not equivalent to reliability or meaningful educational use.'},
    {id:'EDU-GR-INF-001', concept:'Digital asset condition and maintenance status', scope:'National Extension', country:'Greece', domain:'Infrastructure', oecd:['infrastructure','funding','monitoring'], source:'Greek inventory systems', availability:'Pending national source and governance validation.', scenarios:['DII-SCH','DII-REG','DII-NAT','DII-EU'], validation:'Illustrative or pending', ai:'AI1; no school ranking', governance:'Underlying access remains with the authorised source; the public Index contains metadata and safe aggregates only.', note:'Do not expose asset-level security details or rank schools.'},
    {id:'EDU-CY-EDEA-001', concept:'eDEA school self-evaluation and development evidence', scope:'National Extension', country:'Cyprus', domain:'Cross-domain', oecd:['governance','pedagogy','monitoring'], source:'eDEA (emerging environment)', availability:'Fields, maturity, authority and access pending.', scenarios:['TPD-SCH','TPD-REG','TPD-NAT','TPD-EU','DII-SCH','DII-REG','DII-NAT','DII-EU','DIN-SCH','DIN-REG','DIN-NAT','DIN-EU','AIT-SCH','AIT-REG','AIT-NAT','AIT-EU'], validation:'Illustrative or pending', ai:'AI0 / AI1 pending validation', governance:'Underlying access remains with the authorised source; the public Index contains metadata and safe aggregates only.', note:'The public Index contains metadata, not personal or school-level records.'},
    {id:'EDU-RO-EWS-001', concept:'Early-warning indicator set for support planning', scope:'National Extension', country:'Romania', domain:'Students', oecd:['monitoring','governance','pedagogy'], source:'MATE and related Romanian systems — theme confirmed by ISJ Argeș', availability:'Exact fields, calculation, source authority, legal basis, access and quality remain pending record-level validation.', scenarios:['DIN-SCH','DIN-REG','DIN-NAT','DIN-EU'], validation:'Illustrative or pending', ai:'AI0; no individual automated profiling', governance:'Underlying access remains with the authorised source; the public Index contains metadata and safe aggregates only.', note:'Model 1.0 prohibits automated individual risk profiling.'},
    {id:'EDU-FI-WELL-001', concept:'Teacher digital wellbeing and technostress', scope:'National Extension', country:'Finland', domain:'Teachers', oecd:['human_resources','capacity_building','monitoring'], source:'OPEKA or related instruments', availability:'Instrument, access and small-group controls pending.', scenarios:['TPD-SCH','TPD-REG','TPD-NAT','TPD-EU','AIT-SCH','AIT-REG','AIT-NAT','AIT-EU'], validation:'Illustrative or pending', ai:'AI1 — descriptive only', governance:'Underlying access remains with the authorised source; the public Index contains metadata and safe aggregates only.', note:'No individual stress inference, employment scoring or automated HR decision.'},
    {id:'EDU-CORE-STU-002', concept:'Enrolment and study status', scope:'Common Core', country:'Common', domain:'Students', oecd:['monitoring'], definition:'Aggregated enrolment or active study status for a defined education level, institution type and reference date or period.', source:'Administrative / student information systems (SIS)', availability:'National status and reference-date rules pending.', scenarios:['DIN-SCH','DIN-REG','DIN-NAT','DIN-EU'], validation:'Illustrative; national validation not submitted', ai:'AI1 — descriptive only', governance:'Underlying access remains with the authorised source; the public Index contains metadata and safe aggregates only.', note:'No identification of individual learners, unsupported exclusion analysis or public ranking.'},
    {id:'EDU-CORE-PER-001', concept:'Progression, completion and repetition', scope:'Common Core', country:'Common', domain:'Performance', oecd:['monitoring','pedagogy'], definition:'Aggregated learner progression, completion or repetition status for a defined cohort and education programme.', source:'Administrative or statistical system', availability:'Cohort and status-rule alignment pending.', scenarios:['DIN-SCH','DIN-REG','DIN-NAT','DIN-EU'], validation:'Illustrative; national validation not submitted', ai:'AI1; no individual prediction', governance:'Underlying access remains with the authorised source; the public Index contains metadata and safe aggregates only.', note:'No individual prediction, public provider ranking or causal claims without context.'},
    {id:'EDU-CORE-PER-002', concept:'Assessment and examination outcomes', scope:'Common Core', country:'Common', domain:'Performance', oecd:['monitoring','pedagogy'], definition:'Aggregated assessment or examination outcomes described with the instrument, population, scale and administration conditions.', source:'Assessment or examination system', availability:'Instrument equivalence and contextualisation pending.', scenarios:['DIN-SCH','DIN-REG','DIN-NAT','DIN-EU'], validation:'Illustrative; national validation not submitted', ai:'AI1; no pooled ranking', governance:'Underlying access remains with the authorised source; the public Index contains metadata and safe aggregates only.', note:'No cross-country ranking without demonstrated equivalence, individual profiling or automated high-stakes decisions.'},
    {id:'EDU-CORE-TEA-002', concept:'Teacher workforce profile and assignment', scope:'Common Core', country:'Common', domain:'Teachers', oecd:['human_resources','monitoring'], definition:'Aggregated teacher workforce profile and assignment information for defined roles, qualifications, status and workload bands.', source:'Personnel or workforce system', availability:'Role, FTE and qualification-code alignment pending.', scenarios:['TPD-SCH','TPD-REG','TPD-NAT','TPD-EU'], validation:'Illustrative; national validation not submitted', ai:'AI1; no staff scoring', governance:'Underlying access remains with the authorised source; the public Index contains metadata and safe aggregates only.', note:'No individual performance assessment, employment action or public staff or school ranking.'},
    {id:'EDU-CORE-TEA-003', concept:'Teacher digital competence and readiness', scope:'Common Core', country:'Common', domain:'Teachers', oecd:['capacity_building','human_resources','pedagogy'], definition:'Teacher digital competence or readiness evidence described with the framework, instrument, method and evidence level used.', source:'DigCompEdu / SELFIE or a national instrument', availability:'Instrument and evidence-method alignment pending.', scenarios:['TPD-SCH','TPD-REG','TPD-NAT','TPD-EU'], validation:'Illustrative; national validation not submitted', ai:'AI1; no individual ranking', governance:'Underlying access remains with the authorised source; the public Index contains metadata and safe aggregates only.', note:'Self-report, observation and demonstrated performance are not equivalent evidence; no individual ranking or employment action.'},
    {id:'EDU-CORE-INF-003', concept:'Technical support and maintenance capacity', scope:'Common Core', country:'Common', domain:'Infrastructure', oecd:['infrastructure','human_resources','funding'], definition:'Capacity and responsiveness of technical support and maintenance services for educational digital infrastructure.', source:'Helpdesk or maintenance system', availability:'Service-model and response-time alignment pending.', scenarios:['DII-SCH','DII-REG','DII-NAT','DII-EU','AIT-SCH','AIT-REG','AIT-NAT','AIT-EU'], validation:'Illustrative; national validation not submitted', ai:'AI1 — descriptive only', governance:'Underlying access remains with the authorised source; the public Index contains metadata and safe aggregates only.', note:'Ticket volume can reflect demand, reporting practice or service failure; no exposure of security incidents or staff ranking.'},
    {id:'EDU-RO-EQU-001', concept:'Socioeconomic and rural–urban context indicators', scope:'National Extension', country:'Romania', domain:'Students', oecd:['governance','funding','monitoring'], source:'SIIIR/MATE/EduPro/CNEE — exact mapping pending', availability:'Variables, legal basis, territorial coding and source mapping pending.', scenarios:['DIN-SCH','DIN-REG','DIN-NAT','DIN-EU'], validation:'Illustrative; national validation not submitted', ai:'AI1 — aggregate only; no individual profiling', governance:'Underlying access remains with the authorised source; the public Index contains metadata and safe aggregates only.', note:'Context indicators describe structural conditions; they must not be used as individual characteristics or causal explanations.'},
    {id:'EDU-RO-SEN-001', concept:'Aggregated learning-support and SEN status', scope:'National Extension', country:'Romania', domain:'Students', oecd:['governance','pedagogy','monitoring'], source:'Relevant Romanian systems — exact source pending', availability:'Categories, legal basis, disclosure controls and authority pending.', scenarios:['DIN-SCH','DIN-REG','DIN-NAT','DIN-EU'], validation:'Illustrative; national validation not submitted', ai:'AI0/AI1; no automated eligibility or risk scoring', governance:'Restricted at source; the public Index contains metadata and no learner-level values.', note:'No identification, diagnosis, automated eligibility or individual risk scoring; strict small-cell and disclosure controls apply.'},
    {id:'EDU-RO-INF-001', concept:'School infrastructure disparity indicators', scope:'National Extension', country:'Romania', domain:'Infrastructure', oecd:['infrastructure','funding','monitoring'], source:'Romanian administrative/infrastructure systems — mapping pending', availability:'Functional-status, platform, territorial and methodology alignment pending.', scenarios:['DII-SCH','DII-REG','DII-NAT','DII-EU','DIN-SCH','DIN-REG','DIN-NAT','DIN-EU'], validation:'Illustrative; national validation not submitted', ai:'AI1 — descriptive only', governance:'Underlying access remains with the authorised source; the public Index contains metadata and safe aggregates only.', note:'A disparity measure describes access conditions and does not by itself establish educational impact; no public school ranking.'},
    {id:'EDU-RO-CYB-001', concept:'Cybersecurity incident metadata', scope:'National Extension', country:'Romania', domain:'Infrastructure', oecd:['governance','infrastructure','monitoring'], source:'Romanian incident-reporting source — authority pending', availability:'Taxonomy, coverage, security boundary and publication rules pending.', scenarios:['DII-SCH','DII-REG','DII-NAT','DII-EU','AIT-SCH','AIT-REG','AIT-NAT','AIT-EU'], validation:'Illustrative; national validation not submitted', ai:'AI0/AI1; no vulnerability exposure or surveillance', governance:'Restricted metadata only: no operational vulnerabilities or identifiable incidents are published; safe aggregates only if their release is authorised.', note:'Incident counts depend on reporting practice and coverage; they are not a direct measure of organisational security quality.'}
  ],
  /* Full pre-validation metadata for every record (D3.2 Pre-final v0.9, Section 6 and Annex B; Romanian records and EDU-RO-EWS-001 from v0.13, Annex B-6 and B-14 to B-17).
     interop: interoperability status where it differs from the default (i18n meta.interopValue). Translated via i18n/src/<lang>.json (data.recordMeta). */
  recordMeta: {
    "EDU-CORE-STU-001": {
      "definition": "Aggregated count or rate of learner attendance and absence for a defined enrolled population, education level and reference period. National rules for scheduled time and authorised absence remain to be mapped.",
      "framework": "OECD participation/equity; Comparative Mapping; Governance Matrix; GDPR; FAIR; Project AI guidance.",
      "population": "Enrolled learners; observation unit may be day, session or scheduled teaching period and requires national confirmation.",
      "unit": "Count and percentage/rate.",
      "aggregation": "School/provider, regional or national aggregate subject to disclosure control.",
      "period": "Term or academic year; shorter operational periods require a stated purpose.",
      "collection": "Administrative entry in a student information or attendance system.",
      "update": "Daily to annual, depending on source; pending national confirmation.",
      "format": "Database/report/dashboard; machine-readable format and export route pending.",
      "access": "Controlled or restricted underlying data; public metadata and safe aggregates only.",
      "personal": "Personal at source; public Index contains no learner-level values.",
      "quality": "Provisional. Completeness, enrolment changes, missing registration and denominator rules require assessment.",
      "comparability": "Concept-level only until national numerator, denominator, reference period and absence rules are mapped.",
      "permitted": "Aggregate participation monitoring, timetable/access review and authorised support planning.",
      "prohibited": "Individual prediction, automated sanction, public ranking, re-identification or unapproved model training.",
      "interpretation": "Absence indicates a participation pattern; it does not establish motivation, cause or future risk.",
      "governance": "source: school/provider; validation: national; decision use: school/provider; metadata publication: consortium.",
      "levels": {
        "source": [
          "school"
        ],
        "validation": [
          "national"
        ],
        "decision": [
          "school"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-CORE-TEA-001": {
      "definition": "Participation by teachers or education staff in digital professional-development activity during a defined period, classified by topic and duration band.",
      "framework": "OECD enabling factors; DigCompEdu; SELFIE; Comparative Mapping; Governance Matrix; GDPR; FAIR.",
      "population": "Teachers or education staff within the stated provider or system.",
      "unit": "Count, participation percentage and duration band.",
      "aggregation": "Provider, regional or national aggregate.",
      "period": "Academic or calendar year.",
      "collection": "Professional-development register, personnel system or validated survey.",
      "update": "Event-based, termly or annual; pending national confirmation.",
      "format": "Register, spreadsheet, database or report; exact national formats pending.",
      "access": "Controlled source; public metadata and non-disclosive aggregates only.",
      "personal": "Personal at source; participation records must not be exposed publicly.",
      "quality": "Provisional. Topic coding, denominator, completion status and external training coverage require confirmation.",
      "comparability": "Comparable only after participant population, topic coding and duration rules are aligned.",
      "permitted": "Planning and reviewing professional-development provision.",
      "prohibited": "Teacher ranking, employment action, inferred competence or automated performance scoring.",
      "interpretation": "Participation is evidence of access to development, not demonstrated competence or classroom impact.",
      "governance": "source: provider/national; validation: national; decision use: school/provider or national; publication: consortium.",
      "levels": {
        "source": [
          "school",
          "national"
        ],
        "validation": [
          "national"
        ],
        "decision": [
          "school",
          "national"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-CORE-INF-001": {
      "definition": "Availability of functional digital devices that learners can use for the stated educational purpose against a defined learner or teaching-space denominator.",
      "framework": "OECD infrastructure; SELFIE; Comparative Mapping; Governance Matrix; FAIR; Project AI guidance.",
      "population": "Managed devices and the authorised learner or teaching-space denominator.",
      "unit": "Count, ratio or percentage.",
      "aggregation": "School/provider, municipal/regional or national aggregate.",
      "period": "Point in time with inventory date.",
      "collection": "Asset inventory and maintenance records.",
      "update": "Real-time to annual; inventory date required.",
      "format": "Asset database, spreadsheet or report; machine-readable status pending.",
      "access": "Controlled operational source; public metadata and safe aggregates only.",
      "personal": "Normally non-personal inventory data, but assignment and support links may create personal-data relevance.",
      "quality": "Provisional. Functional status, availability during lessons, shared use and inventory age require checks.",
      "comparability": "Requires common functional definition and denominator; raw device counts are not comparable.",
      "permitted": "Repair, redeployment, procurement and access planning.",
      "prohibited": "School ranking without context or inference of individual disadvantage from device assignment.",
      "interpretation": "A device listed in inventory is not necessarily functional, accessible or available when required.",
      "governance": "source: school/municipal/national; validation: national; decision use: school/municipal; publication: consortium.",
      "levels": {
        "source": [
          "school",
          "regional",
          "national"
        ],
        "validation": [
          "national"
        ],
        "decision": [
          "school",
          "regional"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-CORE-INF-002": {
      "definition": "Availability and adequacy of internet or network connectivity for the stated educational activities, location and reference period.",
      "framework": "OECD infrastructure; SELFIE; Comparative Mapping; Governance Matrix; FAIR.",
      "population": "Schools, sites, teaching spaces or network services.",
      "unit": "Availability category, bandwidth, reliability or service-quality measure.",
      "aggregation": "School/site, regional or national aggregate.",
      "period": "Point in time or defined monitoring period.",
      "collection": "Network, infrastructure, contract or service-monitoring records.",
      "update": "Real-time to annual depending on measure.",
      "format": "Monitoring system, contract register, dashboard or report.",
      "access": "Operational details may be restricted; public metadata must exclude security-sensitive network information.",
      "personal": "Normally non-personal; user-level logs are outside the public record.",
      "quality": "Provisional. Adequacy threshold, measured versus contracted service and outage coverage require confirmation.",
      "comparability": "No direct comparison until adequacy thresholds, locations and measurement methods are aligned.",
      "permitted": "Infrastructure planning and service review.",
      "prohibited": "Exposure of network-security details, user surveillance or ranking without contextual need.",
      "interpretation": "Contracted speed or nominal availability does not by itself demonstrate reliable classroom access.",
      "governance": "source: provider/municipal/national; validation: national; decision use: school/municipal/national; publication: consortium.",
      "levels": {
        "source": [
          "school",
          "regional",
          "national"
        ],
        "validation": [
          "national"
        ],
        "decision": [
          "school",
          "regional",
          "national"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-GR-INF-001": {
      "definition": "Condition, maintenance state and lifecycle information for digital assets in the proposed Greek national extension.",
      "framework": "OECD infrastructure; Comparative Mapping; Greek partner feedback; Governance Matrix; FAIR.",
      "population": "Digital assets managed by the relevant Greek education organisation.",
      "unit": "Count and lifecycle/condition category.",
      "aggregation": "School or authorised administrative aggregate.",
      "period": "Point in time plus maintenance history where authorised.",
      "collection": "Greek asset inventory and maintenance systems; exact source pending.",
      "update": "Pending national confirmation.",
      "format": "Pending national confirmation.",
      "access": "Pending; expected controlled operational source.",
      "personal": "Primarily asset data; assignment or support links may create personal-data relevance.",
      "quality": "Not assessed; source, coverage, coding and update cycle require Greek validation.",
      "comparability": "National Extension; no cross-country comparability claimed.",
      "permitted": "Greek infrastructure maintenance and planning after national confirmation.",
      "prohibited": "Public school ranking, exposure of security details or unapproved individual linkage.",
      "interpretation": "The record preserves a proposed national use without presenting it as a four-country Core concept.",
      "governance": "source/validation/decision levels: pending Greek confirmation; publication: consortium after validation.",
      "levels": {
        "source": [
          "pending"
        ],
        "validation": [
          "pending"
        ],
        "decision": [
          "pending"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-CY-EDEA-001": {
      "definition": "School self-evaluation and development evidence associated with the emerging eDEA environment in Cyprus.",
      "framework": "SELFIE; OECD enabling factors; Comparative Mapping; Cyprus partner feedback; Governance Matrix; GDPR; FAIR.",
      "population": "Schools, staff or development activities represented by the confirmed eDEA design.",
      "unit": "Category, indicator or aggregate score; exact specification pending.",
      "aggregation": "Expected school/provider aggregate; pending national confirmation.",
      "period": "Survey or evaluation cycle; pending.",
      "collection": "eDEA environment or related school-evaluation process; maturity and exact source pending.",
      "update": "Pending national confirmation.",
      "format": "Pending national confirmation.",
      "access": "Pending; public Index metadata only until governance is confirmed.",
      "personal": "Unknown/mixed pending field-level review.",
      "quality": "Not assessed; instrument, coverage, maturity and authority require validation.",
      "comparability": "National Extension; cross-country equivalence not claimed.",
      "permitted": "School development and self-evaluation after national confirmation.",
      "prohibited": "High-stakes school or staff ranking and automated recommendations without approval.",
      "interpretation": "Self-evaluation evidence supports reflection and planning; it is not an independent performance judgement.",
      "governance": "source/validation/decision levels: pending Cypriot confirmation; publication: consortium after validation.",
      "levels": {
        "source": [
          "pending"
        ],
        "validation": [
          "pending"
        ],
        "decision": [
          "pending"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-RO-EWS-001": {
      "definition": "Romanian early-support and dropout-prevention indicator set proposed for authorised planning with MATE; exact operational fields and definitions require record-level national validation.",
      "framework": "OECD equity/participation; Comparative Mapping; MATE; Romanian partner feedback; Governance Matrix; GDPR; Project AI guidance.",
      "population": "Learner groups or schools covered by the authorised support process; person-level operational use remains outside the public Model.",
      "unit": "Aggregate indicator/category, count or rate; exact specification pending.",
      "aggregation": "School or county aggregate with disclosure control; public Index contains metadata only.",
      "period": "Pending record-level Romanian confirmation.",
      "collection": "MATE and related Romanian systems. ISJ Argeș feedback confirms thematic relevance; exact fields, transfer route and update cycle remain pending.",
      "update": "Pending.",
      "format": "Pending.",
      "interop": "manual_cross_reference reported for the Romanian SIIIR/EduPro environment; exact system-to-concept mapping remains pending.",
      "access": "Restricted/secure operational environment expected; no public underlying data.",
      "personal": "Likely personal and potentially high sensitivity; field-level legal review required.",
      "quality": "Partner-supported theme; exact field quality, missingness and calculation rules are not yet validated.",
      "comparability": "National Extension; no cross-country comparison claimed.",
      "permitted": "Aggregate school/county support planning after legal, source and governance confirmation.",
      "prohibited": "Public profiling, automated referral or sanction, individual risk score publication and unapproved AI training.",
      "interpretation": "An aggregate pattern can support human planning; it must not be treated as proof about an individual learner, cause or future outcome.",
      "governance": "school data may be reviewed at county inspectorate level before national transmission; exact SIIIR/MATE responsibilities and legal authority require record-level confirmation; publication: consortium metadata only.",
      "levels": {
        "source": [
          "pending"
        ],
        "validation": [
          "pending"
        ],
        "decision": [
          "pending"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-FI-WELL-001": {
      "definition": "Aggregate teacher digital-wellbeing and technostress evidence derived from an authorised Finnish instrument or related process.",
      "framework": "OECD enabling factors; DigCompEdu; SELFIE; Comparative Mapping; Finnish partner feedback; GDPR; FAIR.",
      "population": "Teachers or education staff covered by the stated instrument.",
      "unit": "Aggregate score, category or percentage with instrument/version recorded.",
      "aggregation": "School/provider, municipal or national aggregate with small-group controls.",
      "period": "Survey wave or defined reference period.",
      "collection": "OPEKA or related validated instrument; exact access and instrument version pending.",
      "update": "Survey cycle; pending confirmation.",
      "format": "Survey export/report; exact format pending.",
      "access": "Controlled source; public metadata and protected aggregates only.",
      "personal": "Personal at source; wellbeing information requires careful confidentiality and aggregation.",
      "quality": "Provisional. Response rate, instrument version, representativeness and small-group suppression require validation.",
      "comparability": "National Extension unless instrument, population and administration are demonstrably aligned.",
      "permitted": "Aggregate professional-development, workload and organisational-support planning.",
      "prohibited": "Individual staff assessment, employment action, diagnosis or public school ranking.",
      "interpretation": "Self-reported technostress identifies perceived conditions; it is not a clinical measure or individual performance score.",
      "governance": "source: provider/municipal/national; validation: Finnish authorised partner; decision use: provider/municipal; publication: consortium.",
      "levels": {
        "source": [
          "school",
          "regional",
          "national"
        ],
        "validation": [
          "national"
        ],
        "decision": [
          "school",
          "regional"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-CORE-STU-002": {
      "definition": "Aggregated enrolment or active study status for a defined education level, institution type and reference date or period.",
      "framework": "OECD participation; Comparative Mapping; Governance Matrix; GDPR; FAIR.",
      "population": "Learners registered within the stated education scope.",
      "unit": "Count, percentage or status category.",
      "aggregation": "School/provider, regional or national aggregate.",
      "period": "Reference date, academic year or defined reporting period.",
      "collection": "Administrative enrolment or student information system.",
      "update": "Event-based to annual; pending national confirmation.",
      "format": "Database, statistical extract or report; exact national formats pending.",
      "access": "Controlled at source; public metadata and disclosure-controlled aggregates only.",
      "personal": "Personal at source; no learner-level values in the Index.",
      "quality": "Provisional. Duplicate registration, transfers, late entry and status rules require confirmation.",
      "comparability": "Requires aligned education scope, reference date and active-status rules.",
      "permitted": "Capacity, participation and authorised planning.",
      "prohibited": "Identification of individual learners, unsupported exclusion analysis or public ranking.",
      "interpretation": "Enrolment indicates formal registration, not attendance, engagement or learning progress.",
      "governance": "source: provider/national; validation: national; decision use: provider/national; publication: consortium.",
      "levels": {
        "source": [
          "school",
          "national"
        ],
        "validation": [
          "national"
        ],
        "decision": [
          "school",
          "national"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-CORE-PER-001": {
      "definition": "Aggregated learner progression, completion or repetition status for a defined cohort and education programme.",
      "framework": "OECD quality/equity; Comparative Mapping; Governance Matrix; GDPR; FAIR.",
      "population": "Defined learner cohort within an education level or programme.",
      "unit": "Count, rate or percentage.",
      "aggregation": "Provider, regional or national cohort aggregate.",
      "period": "Academic year or cohort cycle.",
      "collection": "Administrative student/progression system or official statistics.",
      "update": "Annual or cohort-based; pending national confirmation.",
      "format": "Database, statistical table or report.",
      "access": "Controlled source; public metadata and approved aggregates only.",
      "personal": "Personal at source; cohort outputs require disclosure control.",
      "quality": "Provisional. Cohort construction, transfers, interruptions and completion rules require mapping.",
      "comparability": "Core–Conditional; no comparison until cohort and status rules are aligned.",
      "permitted": "System and provider planning, equity review and programme evaluation.",
      "prohibited": "Individual prediction, public provider ranking or causal claims without context.",
      "interpretation": "Progression status describes an administrative outcome and does not establish the reason for it.",
      "governance": "source: provider/national; validation: national; decision use: provider/national; publication: consortium.",
      "levels": {
        "source": [
          "school",
          "national"
        ],
        "validation": [
          "national"
        ],
        "decision": [
          "school",
          "national"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-CORE-PER-002": {
      "definition": "Aggregated assessment or examination outcomes described with the instrument, population, scale and administration conditions.",
      "framework": "OECD outcomes; DigComp where applicable; Comparative Mapping; Governance Matrix; GDPR; FAIR.",
      "population": "Learners who participated in the named assessment or examination.",
      "unit": "Score distribution, level/category, pass rate or percentage.",
      "aggregation": "Provider, regional or national aggregate subject to equivalence and disclosure controls.",
      "period": "Assessment administration or academic year.",
      "collection": "Official assessment/examination system or validated instrument.",
      "update": "Per administration cycle.",
      "format": "Assessment database, statistical extract or report.",
      "access": "Controlled/restricted underlying results; public metadata and approved aggregates only.",
      "personal": "Personal at source; potentially high impact if linked to individual decisions.",
      "quality": "Provisional. Instrument validity, participation, scaling, exclusions and administration conditions require evidence.",
      "comparability": "Core–Conditional; pooled ranking is prohibited without demonstrated equivalence.",
      "permitted": "Curriculum and programme review using contextual aggregate evidence.",
      "prohibited": "Unsupported cross-country ranking, individual profiling or automated high-stakes decisions.",
      "interpretation": "An outcome reflects performance on a specified instrument under stated conditions, not a universal measure of ability.",
      "governance": "source/validation: national or authorised assessment body; decision use: provider/national; publication: consortium.",
      "levels": {
        "source": [
          "national"
        ],
        "validation": [
          "national"
        ],
        "decision": [
          "school",
          "national"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-CORE-TEA-002": {
      "definition": "Aggregated teacher workforce profile and assignment information for defined roles, qualifications, status and workload bands.",
      "framework": "OECD workforce/enabling factors; Comparative Mapping; Governance Matrix; GDPR; FAIR.",
      "population": "Teachers or education staff within the stated education scope.",
      "unit": "Count, percentage, ratio or workload band.",
      "aggregation": "Provider, regional or national aggregate.",
      "period": "Reference date or academic/calendar year.",
      "collection": "Personnel, payroll or workforce administration system.",
      "update": "Event-based to annual; pending national confirmation.",
      "format": "Administrative database, statistical extract or report.",
      "access": "Controlled underlying personnel data; public metadata and protected aggregates only.",
      "personal": "Personal at source; employment information requires strict role-based access.",
      "quality": "Provisional. Role codes, full-time equivalence, multiple assignments and qualification coding require confirmation.",
      "comparability": "Requires aligned role, status, qualification and workload classifications.",
      "permitted": "Workforce planning and aggregate capacity analysis.",
      "prohibited": "Individual performance assessment, employment action or public staff/school ranking.",
      "interpretation": "Workforce profile describes capacity and assignment; it does not measure teaching quality.",
      "governance": "source: provider/national; validation: national; decision use: provider/national; publication: consortium.",
      "levels": {
        "source": [
          "school",
          "national"
        ],
        "validation": [
          "national"
        ],
        "decision": [
          "school",
          "national"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-CORE-TEA-003": {
      "definition": "Teacher digital competence or readiness evidence described with the framework, instrument, method and evidence level used.",
      "framework": "DigCompEdu; SELFIE; OECD enabling factors; Comparative Mapping; Governance Matrix; GDPR; FAIR.",
      "population": "Teachers or education staff participating in the named instrument or process.",
      "unit": "Framework level, category, score or percentage.",
      "aggregation": "Provider, regional or national aggregate with instrument/version retained.",
      "period": "Survey, assessment or observation cycle.",
      "collection": "Self-assessment, validated assessment, observation or mixed evidence; method must be explicit.",
      "update": "Instrument cycle; pending national confirmation.",
      "format": "Survey/assessment export, dashboard or report.",
      "access": "Controlled source; public metadata and aggregate results only.",
      "personal": "Personal at source and potentially sensitive in employment contexts.",
      "quality": "Provisional. Instrument validity, response rate, evidence method and representativeness require assessment.",
      "comparability": "Core–Conditional; self-report, observation and demonstrated performance are not equivalent.",
      "permitted": "Aggregate professional-development planning and support evaluation.",
      "prohibited": "Individual ranking, employment action or inference of classroom effectiveness.",
      "interpretation": "The result represents evidence from a named method, not a complete judgement of professional competence.",
      "governance": "source: provider/national; validation: national; decision use: provider/national; publication: consortium.",
      "levels": {
        "source": [
          "school",
          "national"
        ],
        "validation": [
          "national"
        ],
        "decision": [
          "school",
          "national"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-CORE-INF-003": {
      "definition": "Capacity and responsiveness of technical support and maintenance services for educational digital infrastructure.",
      "framework": "OECD infrastructure/enabling factors; SELFIE; Comparative Mapping; Governance Matrix; FAIR.",
      "population": "Support requests, managed assets, schools or service units within the stated scope.",
      "unit": "Count, response-time band, resolution rate, backlog or service category.",
      "aggregation": "Provider, municipal/regional or national aggregate.",
      "period": "Month, term or academic/calendar year.",
      "collection": "Helpdesk, maintenance or service-management system.",
      "update": "Real-time to annual depending on measure.",
      "format": "Ticketing system, database, dashboard or report.",
      "access": "Operational details controlled; public metadata excludes credentials and security-sensitive incident content.",
      "personal": "Mixed; ticket contents may contain staff, learner or security information.",
      "quality": "Provisional. Ticket scope, duplicate requests, closure rules and outsourced support coverage require confirmation.",
      "comparability": "Core–Conditional; service model and response definitions must be aligned.",
      "permitted": "Service planning, maintenance prioritisation and capacity review.",
      "prohibited": "Exposure of security incidents, individual staff ranking or comparison without service-model context.",
      "interpretation": "Ticket volume can reflect demand, reporting practice or service failure and must be read with capacity and coverage.",
      "governance": "source: provider/municipal/national; validation: national; decision use: provider/municipal; publication: consortium.",
      "levels": {
        "source": [
          "school",
          "regional",
          "national"
        ],
        "validation": [
          "national"
        ],
        "decision": [
          "school",
          "regional"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-RO-EQU-001": {
      "definition": "Aggregated Romanian socioeconomic and rural/urban context indicators proposed for equity monitoring; exact variables, categories and legal basis require national validation.",
      "framework": "OECD equity; Romanian partner feedback; Comparative Mapping; Governance Matrix; GDPR; FAIR.",
      "population": "Schools, territories or disclosure-controlled learner groups.",
      "unit": "Category, count, rate or percentage; exact national specification pending.",
      "aggregation": "School, county or national aggregate subject to disclosure and legal review.",
      "period": "Academic or calendar year; pending confirmation.",
      "collection": "Romanian partner feedback identifies SIIIR, MATE, EduPro and CNEE platforms as relevant systems; exact source for each variable is pending.",
      "update": "Pending.",
      "format": "Pending; manual cross-referencing between systems may occur.",
      "interop": "manual_cross_reference reported for the Romanian SIIIR/EduPro environment; exact system-to-concept mapping remains pending.",
      "access": "Controlled/restricted; public metadata and safe aggregates only.",
      "personal": "Personal or potentially sensitive at source; ethnicity or comparable sensitive categories require aggregation and a clear legal basis.",
      "quality": "Not assessed; category definitions, missingness, territorial coding and source linkage require validation.",
      "comparability": "National Extension; no cross-country equivalence claimed.",
      "permitted": "Aggregate equity monitoring and authorised resource planning.",
      "prohibited": "Individual profiling, stigma, eligibility decisions without legal authority or public ranking.",
      "interpretation": "Context indicators describe structural conditions and must not be used as individual characteristics or causal explanations.",
      "governance": "source and access authority pending; county inspectorate use may support monitoring and allocation after national confirmation.",
      "levels": {
        "source": [
          "pending"
        ],
        "validation": [
          "pending"
        ],
        "decision": [
          "pending"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-RO-SEN-001": {
      "definition": "Aggregated Romanian learning-support and special-educational-needs status proposed for planning accessible support; exact categories and legal basis require national validation.",
      "framework": "OECD equity/inclusion; Romanian partner feedback; Comparative Mapping; Governance Matrix; GDPR.",
      "population": "Disclosure-controlled learner groups, schools or territories receiving or requiring support.",
      "unit": "Aggregate count, percentage or approved category.",
      "aggregation": "School, county or national aggregate with strict small-cell and disclosure controls.",
      "period": "Academic year or defined reporting period; pending confirmation.",
      "collection": "Relevant Romanian education systems identified in partner feedback; exact source and category definitions remain pending.",
      "update": "Pending.",
      "format": "Pending.",
      "interop": "manual_cross_reference reported for the Romanian SIIIR/EduPro environment; exact system-to-concept mapping remains pending.",
      "access": "Restricted at source; public Index contains metadata and no learner-level values.",
      "personal": "Special-category or high-sensitivity information may be involved; explicit legal basis and enhanced safeguards are required.",
      "quality": "Not assessed; coverage, category rules, service-status meaning and missingness require validation.",
      "comparability": "National Extension; cross-country comparison is not approved.",
      "permitted": "Aggregate accessibility and support-capacity planning after legal and governance confirmation.",
      "prohibited": "Identification, diagnosis, automated eligibility, individual risk scoring, stigma or public comparison.",
      "interpretation": "Support status reflects an administrative or service context and is not a complete description of a learner.",
      "governance": "source, validator, access approver and legal act remain pending Romanian record-level confirmation.",
      "levels": {
        "source": [
          "pending"
        ],
        "validation": [
          "pending"
        ],
        "decision": [
          "pending"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-RO-INF-001": {
      "definition": "Romanian school infrastructure disparity indicators comparing functional devices, connectivity, platform availability or related support conditions across territories.",
      "framework": "OECD infrastructure/funding; Romanian partner feedback; Comparative Mapping; Governance Matrix; FAIR.",
      "population": "Schools or counties within the confirmed national infrastructure scope.",
      "unit": "Count, percentage, rate or disparity measure with methodology stated.",
      "aggregation": "School, county or national aggregate.",
      "period": "Reference date or academic year; pending confirmation.",
      "collection": "Romanian systems named in partner feedback may contribute; exact inventory and platform sources require confirmation.",
      "update": "Pending.",
      "format": "Pending; interoperability and manual reconciliation may affect production.",
      "interop": "manual_cross_reference reported for the Romanian SIIIR/EduPro environment; exact system-to-concept mapping remains pending.",
      "access": "Controlled source; public metadata and approved aggregates only.",
      "personal": "Normally non-personal at aggregate asset level; linkage may introduce personal or confidential operational information.",
      "quality": "Not assessed; functional-status rules, coverage, platform definitions and territorial coding require validation.",
      "comparability": "National Extension until definitions and methodology are confirmed.",
      "permitted": "County/national investment planning and equitable resource allocation.",
      "prohibited": "Public school ranking or inference about learner/teacher performance.",
      "interpretation": "A disparity measure describes access conditions and does not by itself establish educational impact.",
      "governance": "county inspectorate may use aggregate evidence for prioritisation; source, validation and national reporting responsibilities require confirmation.",
      "levels": {
        "source": [
          "pending"
        ],
        "validation": [
          "pending"
        ],
        "decision": [
          "pending"
        ],
        "publication": [
          "consortium"
        ]
      }
    },
    "EDU-RO-CYB-001": {
      "definition": "Aggregated Romanian cybersecurity incident metadata proposed for system-risk monitoring; event taxonomy and reporting authority require national validation.",
      "framework": "OECD governance/infrastructure; Romanian partner feedback; Governance Matrix; GDPR; security governance.",
      "population": "Education organisations, services or systems within the authorised reporting scope.",
      "unit": "Aggregate incident count, category, severity band or response indicator.",
      "aggregation": "County or national aggregate; operational incident details and vulnerabilities are excluded from the public Index.",
      "period": "Month, term or year; pending confirmation.",
      "collection": "Relevant Romanian reporting or education systems; exact incident-reporting source and authority remain pending.",
      "update": "Pending.",
      "format": "Restricted incident register, report or aggregate extract; pending.",
      "interop": "manual_cross_reference reported for the Romanian SIIIR/EduPro environment; exact system-to-concept mapping remains pending.",
      "access": "Restricted/security-controlled; public metadata only unless safe aggregate release is authorised.",
      "personal": "Mixed; incident reports may contain personal, confidential or security-sensitive information.",
      "quality": "Not assessed; taxonomy, duplicate events, severity rules, reporting coverage and closure status require validation.",
      "comparability": "National Extension; no cross-country incident comparison without aligned taxonomy.",
      "permitted": "Aggregate resilience planning, support allocation and authorised monitoring.",
      "prohibited": "Publication of vulnerabilities, identifiable incidents, staff blame, surveillance or unapproved model training.",
      "interpretation": "Incident counts depend on reporting practice and coverage and are not a direct measure of organisational security quality.",
      "governance": "security authority, source owner, validator, publication boundary and legal basis remain pending Romanian confirmation.",
      "levels": {
        "source": [
          "pending"
        ],
        "validation": [
          "pending"
        ],
        "decision": [
          "pending"
        ],
        "publication": [
          "consortium"
        ]
      }
    }
  },
  roles: [
    ['Decision owner','Defines the question, authorises action and owns follow-up.','School, provider, municipality or ministry'],
    ['Data owner / controller','Determines authorised purposes and means for the underlying processing.','Relevant public authority or institution'],
    ['Data steward','Maintains definitions, lineage, quality checks and metadata.','Administrative, statistical or ICT function'],
    ['Validator','Confirms that a concept and source are described correctly.','Authorised national partner or authority'],
    ['School data team','Interprets evidence with educational context and documents recommendations.','Leadership, teaching, support and technical representation'],
    ['Technical custodian / processor','Operates systems and approved access/security controls.','Internal ICT or contracted provider'],
    ['DPO / legal adviser','Reviews lawfulness, proportionality, rights and high-risk processing.','Independent advisory or oversight role'],
    ['Index maintainer','Publishes metadata, status, limitations and change history.','INNOVADE technical lead with IURC scientific approval']
  ],
  fieldGroups: [
    ['Identity and classification','Record ID, concept name, display label, definition, version, record status, scope, country, domain and framework alignment.'],
    ['Statistical and semantic specification','Population, education level, unit, observation unit, published aggregation, reference period, disaggregation, coding and crosswalk.'],
    ['Source and technical characteristics','Source system, type and authority; collection method, update, availability, format, machine readability, interoperability and workload.'],
    ['Governance, law, ethics and security','Owner, steward, validator, governance level, access, personal-data status, authority, purpose, uses, retention and controls.'],
    ['Quality, comparability and provenance','Quality, completeness, timeliness, consistency, accuracy, comparability, missingness, gaps, provenance and assessment date.'],
    ['Decision and scenario links','Decision purpose, intended users, scenario, role in the cycle, interpretation, related concepts and actionability.'],
    ['AI suitability and boundaries','AI class, allowed and prohibited uses, training eligibility, representativeness, bias, oversight, explanation and approval.'],
    ['Validation and lifecycle','National validation status, authority and date, changes, maintainer, review date and retirement reason.']
  ],
  indexAiClasses: [
    ['AI0 — Not suitable','No AI/ML use; metadata may remain searchable. Used where legality, quality, source or purpose is unconfirmed.'],
    ['AI1 — Descriptive','Dashboards and non-predictive summaries. Requires definition, provenance, limitations and approved access.'],
    ['AI2 — Human decision support','Aggregated detection or recommendations reviewed by an accountable human. Requires purpose, bias review, logs, override and interpretation guidance.'],
    ['AI3 — Model evaluation','Controlled robustness or fairness testing of a specified model. Secure environment, approved protocol and no automatic deployment.'],
    ['AI4 — Training / fine-tuning','Specific lawful purpose under separate written approval. Requires authority, minimisation, security, provenance, representativeness, retention and governance.']
  ],
  aiClasses: [
    ['AI literacy','Staff operating AI need context-appropriate literacy; learner competence does not authorise system deployment.'],
    ['Descriptive use','Dashboards and summaries remain subject to quality, privacy, access and interpretation rules.'],
    ['Human decision support','Aggregated planning or pattern detection only with purpose, quality, bias review, logs, competent oversight and authority to reject the output.'],
    ['High-risk check','Admission, access or assignment, evaluation or steering of learning, education-level assessment and test-monitoring uses require formal classification and controls.'],
    ['Excluded / prohibited','Emotion recognition (except narrow legal exceptions), sensitive-trait inference, re-identification, automated discipline, individual dropout or vulnerability scoring, unapproved training.']
  ],
  implementation: [
    ['1','Substantive approval','Review principles, Core, Extensions, roles, scenarios and exclusions.','Partner review log and approved English master.'],
    ['2','National validation','Confirm sources, owners, definitions, lawful routes, access, update cycles and quality.','Record-level national validation register.'],
    ['3','Translation','Create GR, RO and FI versions from the approved master.','Controlled files and terminology register.'],
    ['4','Interactive publication','Implement Model and Index navigation, diagrams, filters, accessibility and persistent IDs.','Public multilingual website, test results and archived release.'],
    ['5','Maintenance','Pilot scenarios, review usefulness and burden, update records and prepare Model 2.0.','Change history, review dates and documented decisions.']
  ]
};
