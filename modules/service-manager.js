// FleetSpan University — Service Manager track. Basic modules from Amy's Service Manager step-by-step guide (cleaned-up draft, Oct 2026), Help Center modules carried over from the Service Advisor track, and Module 15 from Amy's DIR desk guide. One object per module; see modules/README.md for the format.
FSU_MODULES.push(
{
  "id": "sm5",
  "title": "Shop process and tech overview",
  "roles": [
    "Service Manager"
  ],
  "order": 5,
  "level": "Basic",
  "status": "Published",
  "version": 2,
  "days": 14,
  "soCount": 1,
  "why": "every other module assumes you can explain how an SO moves through the shop and who owns each stage.",
  "before": [
    "you need one SO that is in progress and your own Fullbay login."
  ],
  "doneRight": "a new tech can name all seven stages, who owns each, and find their own open SOs without help.",
  "wrong": [
    "A tech is working on a job but their status is in **Red**: the tech isn’t clocked in or assigned to the SO.",
    "A tech can't find an SO: check **By Tech** on the In Process tab; it may be unassigned.",
    "The tech has left the job but the SO isn’t in the **Review** section: the tech has not marked the SO as complete."
  ],
  "items": [
    {
      "type": "step",
      "text": "Click **Service** in the left menu. The main sections are Tech Home, Service, Parts, Office and Reporting."
    },
    {
      "type": "step",
      "text": "Open the **In Process** tab and switch the view to **By Status**. You now see where every open SO sits."
    },
    {
      "type": "step",
      "text": "Open one SO and walk its SO tracker out loud: the **Service** row (**Assign**, **Diagnose**, **Authorize**, **Repair**, **Invoice**) and the **Parts** row (**Quote**, **Order**, **Receive**)."
    },
    {
      "type": "step",
      "text": "For each stage, name who owns it: the Service Advisor creates and authorizes, the Tech diagnoses and repairs, Parts prices and orders and who creates the invoice at your shop."
    },
    {
      "type": "step",
      "text": "Click **Tech Home** in the left menu. It shows Efficiency and Utilization stats and the tabs Open SOs, Returns, Stats and Details."
    },
    {
      "type": "step",
      "text": "Show a new tech where their own open SOs and stats are on Tech Home."
    },
    {
      "type": "quiz",
      "q": "Which view on the In Process tab shows where every open SO sits?",
      "options": [
        "By Tech",
        "By Status",
        "Unscheduled Work",
        "Deleted SOs"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "What are the seven stages, in order?",
      "options": [
        "Diagnose, Assign, Authorize, Price Parts, Repair, Order Parts, Invoice",
        "Assign, Authorize, Diagnose, Repair, Price Parts, Order Parts, Invoice",
        "Assign, Diagnose, Price Parts, Authorize, Order Parts, Repair, Invoice"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "Who prices and orders the parts?",
      "options": [
        "The Tech",
        "The Service Advisor",
        "Parts",
        "The VP"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "Which stages does the Tech own?",
      "options": [
        "Diagnose and repair",
        "Create and authorize",
        "Price and order",
        "Invoice"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "A tech can't find an SO. Where do you check?",
      "options": [
        "The Text Messages Report",
        "Pending Repairs",
        "The Fleet Report",
        "By Tech on the In Process tab; it may be unassigned"
      ],
      "answer": 3
    },
    {
      "type": "signoff",
      "text": "Can confidently walk through each step with no assistance and walks a new tech through the shop process without using notes. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "sm6",
  "title": "SO review",
  "roles": [
    "Service Manager"
  ],
  "order": 7,
  "level": "Basic",
  "status": "Published",
  "version": 3,
  "days": 14,
  "soCount": 10,
  "why": "this is the last check before money goes out the door. A bad SO that gets invoiced costs you a credit memo and a customer call.",
  "before": [
    "the Review step must be turned on and your role needs the permission that requires review before invoicing. Ask the account owner if you can't see the step on the Service page."
  ],
  "doneRight": "an SO moves on only when all six checks pass, and any SO you fail has a note naming the problem and next steps.",
  "wrong": [
    "Hours billed don't match clocked time: check the tech's timesheet first (see the Clock-ins and Samsara module), then decide whether the hours or the clock entry is wrong.",
    "A part is still unpriced: send it to Parts; don't price it yourself.",
    "The tech failed to complete any repairs or action items, do not complete them for them. Contact the tech and have him complete his tasks."
  ],
  "items": [
    {
      "type": "step",
      "text": "Open the SOs that are waiting for review."
    },
    {
      "type": "step",
      "text": "Open the SO and check **authorization first**: every Action Item you will bill has been authorized/declined (moved to pending)."
    },
    {
      "type": "step",
      "text": "Check **labor**: click the **$** icon to see Expected, Invoiced and SO Hours. Compare the hours billed with the tech's clocked time on the SO. Ensure you are hitting the expected Margin shown."
    },
    {
      "type": "step",
      "text": "Check **the write-up**: each Action Item has the complaint, the cause and the correction written in plain words."
    },
    {
      "type": "step",
      "text": "Verify that the words tell the complete story. Use AI in Fullbay to clean up the tech's hand-keyed information."
    },
    {
      "type": "step",
      "text": "Check **the inspection**: it is completed and anything defective has its own Action Item."
    },
    {
      "type": "step",
      "text": "If everything passes, leave a note on the SO stating that you have reviewed and confirmed your portion of the SO. Do not approve the review without a parts note confirming they have also reviewed the SO for accuracy."
    },
    {
      "type": "step",
      "text": "If anything fails, contact the tech or service advisor for clarity on the action items in question."
    },
    {
      "type": "quiz",
      "q": "What do you check first on an SO waiting for review?",
      "options": [
        "Authorization",
        "The inspection",
        "The write-up",
        "Labor"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "Where do you see Expected, Invoiced and SO Hours?",
      "options": [
        "The Schedule page",
        "Tech Home",
        "The $ icon",
        "The Text Messages Report"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "Everything passes. What must be on the SO before you approve the review?",
      "options": [
        "A customer text",
        "A parts note confirming they have also reviewed the SO",
        "A new due date",
        "A Samsara report"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "A part is still unpriced. What do you do?",
      "options": [
        "Price it yourself",
        "Invoice without it",
        "Delete the line",
        "Send it to Parts; don't price it yourself"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "The tech failed to complete repairs on the SO. What do you do?",
      "options": [
        "Contact the tech and have him complete his tasks",
        "Complete them for him",
        "Approve the review anyway",
        "Move the SO to Pending"
      ],
      "answer": 0
    },
    {
      "type": "signoff",
      "text": "reviews 10 SOs: invoiced hours are at or above margin, parts are received and at or above margins, complaint, cause and correction written, authorization on file, review has been verified and customer is aware of the vehicle status. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "sm7",
  "title": "Daily meeting and calendar",
  "roles": [
    "Service Manager"
  ],
  "order": 8,
  "level": "Basic",
  "status": "Published",
  "version": 2,
  "days": 14,
  "entry": {
    "title": "Meeting and capacity conflict",
    "help": "Enter the date you ran the meeting and the SO number of the capacity conflict you resolved.",
    "rows": 1,
    "fields": [
      {
        "label": "Meeting date",
        "type": "date"
      },
      {
        "label": "SO number of the conflict",
        "type": "text"
      }
    ]
  },
  "why": "the schedule is where a full shop either stays full or quietly loses billable hours. You settle the next day's capacity before the shop closes.",
  "before": [
    "10 minutes before the meeting, open **Service** and the **Schedule** page."
  ],
  "doneRight": "no work is left in Unassigned or Unscheduled at the end of the meeting, and no tech is booked past their working hours.",
  "wrong": [
    "Events won't fit a tech's day: check that **Follow Employee Schedule** is on and the tech's work schedule is set.",
    "Autofill picks the wrong time: type the time in yourself.",
    "The schedule isn’t showing the invoice/expected time on the tech calendar: verify the SO has invoiced or expected hours set for each action item."
  ],
  "items": [
    {
      "type": "step",
      "text": "On the **Schedule** page, filter by your shop. Keep the view to fewer than 20 people and about one week out so it loads fast."
    },
    {
      "type": "step",
      "text": "Look at the left column: **Service Requests**, **Unassigned Work** and **Unscheduled Work**. Anything sitting there needs a tech and a time on the schedule or a note indicating why it isn’t scheduled."
    },
    {
      "type": "step",
      "text": "Click **Service**, open **In Process** and choose **By Tech**. Green means a tech is on an assigned SO. Red means a tech is clocked in but not on an assigned SO."
    },
    {
      "type": "step",
      "text": "Switch the view to **By Status** and note SOs stuck waiting on parts or authorization."
    },
    {
      "type": "step",
      "text": "Run the meeting with the Service Advisors and Parts: what finished today, what is on the schedule tomorrow, what is waiting on parts, what is waiting on authorization, and what is blocked."
    },
    {
      "type": "step",
      "text": "**Ensure that each SO that was called out has notes indicating what the problem is and where it stands.**"
    },
    {
      "type": "step",
      "text": "Fix capacity conflicts on the calendar: drag the SO to another tech's slot, or click a slot and choose **Add SO Event** and type the time."
    },
    {
      "type": "step",
      "text": "Tell the owner of every item what they need to do before the next meeting."
    },
    {
      "type": "quiz",
      "q": "How do you set up the Schedule page?",
      "options": [
        "Show every shop, a month out",
        "Filter by your shop, fewer than 20 people, about one week out",
        "Today only",
        "Filter by tech, one day out"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "On In Process, By Tech, what does Red mean?",
      "options": [
        "The tech is on an assigned SO",
        "The tech is clocked out",
        "The SO is past due",
        "The tech is clocked in but not on an assigned SO"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "Something is sitting in Unassigned Work. What does it need?",
      "options": [
        "A tech and a time on the schedule, or a note saying why it isn't scheduled",
        "A new SO",
        "Nothing until tomorrow",
        "A customer text"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "Events won't fit a tech's day. What do you check?",
      "options": [
        "The tech's password",
        "The Fleet Report",
        "That Follow Employee Schedule is on and the tech's work schedule is set",
        "The All Revenue Report"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "What does done right look like at the end of the meeting?",
      "options": [
        "Every SO is invoiced",
        "No work left in Unassigned or Unscheduled, and no tech booked past their hours",
        "Every tech is Red",
        "The schedule is empty"
      ],
      "answer": 1
    },
    {
      "type": "signoff",
      "text": "runs the daily meeting to the agenda and resolves one capacity conflict. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "sm8",
  "title": "Customer comms and escalations",
  "roles": [
    "Service Manager"
  ],
  "order": 9,
  "level": "Basic",
  "status": "Published",
  "version": 2,
  "days": 14,
  "soCount": 1,
  "why": "the Service Advisor sends the day-to-day updates. You step in when a customer is unhappy, stuck, or has had no answer, and you own customer satisfaction.",
  "before": [
    "texting only works for a contact with a cell number on file and the right **Notification Preferences** turned on. Two-way texting must be enabled for your shop. If you do not have the ability to text, let your trainer know."
  ],
  "doneRight": "no incoming message is left unanswered, and every escalation has a written outcome on the SO.",
  "wrong": [
    "The text won't send: check the contact has a cell number and that texting is on for the shop.",
    "The customer says they never got a message: check the contact's **Notification Preferences**.",
    "The customer does not reply to your text. Give the customer a call and ensure the number listed is a cell number and give the customer an update when you are verifying the customer contact info."
  ],
  "items": [
    {
      "type": "step",
      "text": "Open the **Text Messages Report** under Reporting. It defaults to the last 30 days of unread messages. Filter by incoming and unread."
    },
    {
      "type": "step",
      "text": "Open each unanswered thread: go to the customer's record and click the **Messages** tab."
    },
    {
      "type": "step",
      "text": "Read the thread, then open the customer's **Services** tab and find the SO the message is about."
    },
    {
      "type": "step",
      "text": "Confirm the facts on the SO before you reply: authorization status, parts status, and where the job sits in the stages."
    },
    {
      "type": "step",
      "text": "Reply from the **Messages** tab, or click the **+** icon and send an ad hoc text. You can attach up to 5 images."
    },
    {
      "type": "step",
      "text": "If the customer needs a call, make it, then write what was agreed in a note on the SO so the advisor sees it."
    },
    {
      "type": "step",
      "text": "Back in the report, mark the thread **Read**. You can mark several at once with the batch action."
    },
    {
      "type": "quiz",
      "q": "Where do you find unanswered customer texts?",
      "options": [
        "The Schedule page",
        "The Text Messages Report under Reporting",
        "Tech Home",
        "The Fleet Report"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "What do you confirm on the SO before you reply?",
      "options": [
        "The tech's clock-ins",
        "The invoice total",
        "Authorization status, parts status, and where the job sits in the stages",
        "The PM schedule"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "How many images can you attach to a text?",
      "options": [
        "Up to 5",
        "1",
        "Up to 10",
        "None"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "You called the customer. What do you do next?",
      "options": [
        "Nothing; the call is enough",
        "Text the tech",
        "Mark the SO complete",
        "Write what was agreed in a note on the SO"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "The customer doesn't reply to your text. What do you do?",
      "options": [
        "Text again tomorrow",
        "Close the thread",
        "Call them, make sure the number is a cell, and give an update",
        "Ask Parts to call"
      ],
      "answer": 2
    },
    {
      "type": "signoff",
      "text": "handles a live escalation and logs the outcome. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "sm9",
  "title": "Financial shop performance and GP",
  "roles": [
    "Service Manager"
  ],
  "order": 10,
  "level": "Basic",
  "status": "Published",
  "version": 2,
  "days": 30,
  "entry": {
    "title": "Month's GP and drivers",
    "help": "Enter the month you reviewed, its GP %, and the two drivers you explained to the VP.",
    "rows": 1,
    "fields": [
      {
        "label": "Month",
        "type": "text"
      },
      {
        "label": "GP %",
        "type": "text"
      },
      {
        "label": "Driver 1",
        "type": "text"
      },
      {
        "label": "Driver 2",
        "type": "text"
      }
    ]
  },
  "why": "gross profit is how you know whether the shop made money. You find the two things that moved it most and say them plainly.",
  "before": [
    "run this on the first working days of the month, for the full month just ended. The Reports Dashboard needs the Owner permission, so ask the owner if you can't open it."
  ],
  "doneRight": "you can state last month's GP and name two drivers with a number behind each.",
  "wrong": [
    "Mileage lines show $0 cost on the All Revenue Report. That is normal.",
    "Numbers look low: check the Work In Progress Report for work done but not yet invoiced."
  ],
  "items": [
    {
      "type": "step",
      "text": "Click **Reporting** and open the **All Revenue Report**. It lists the Revenue Reports under the revenue category."
    },
    {
      "type": "step",
      "text": "Set the date range to last month and click **Go**."
    },
    {
      "type": "step",
      "text": "Read revenue, cost and margin for each category (labor, parts and so on). Write down the margin for labor and for parts."
    },
    {
      "type": "step",
      "text": "Compare to the site targets: cost at or below targets and margin at or above targets."
    },
    {
      "type": "step",
      "text": "Open the **Employee Statistics Report** and note each tech's Efficiency, Utilization and Revenue. The site targets are Efficiency at or above targets, Utilization above targets and revenue per tech at or above targets for the month."
    },
    {
      "type": "step",
      "text": "Open the **Work In Progress Report** and note the money not yet invoiced."
    },
    {
      "type": "step",
      "text": "Pick the **top two drivers** of the month's GP (for example, parts margin dropped, or two techs were under their Efficiency target) and write one sentence on each for your leadership team."
    },
    {
      "type": "step",
      "text": "Share the numbers and the two drivers with the VP."
    },
    {
      "type": "quiz",
      "q": "Which report shows revenue, cost and margin by category?",
      "options": [
        "Employee Statistics Report",
        "Fleet Report",
        "All Revenue Report",
        "Text Messages Report"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "What are the site's cost and margin benchmarks?",
      "options": [
        "Cost at or above targets, margin at or below targets",
        "Cost doesn't matter as long as revenue is up",
        "Cost at or below targets, margin at or above targets",
        "Cost is high and margins are low"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "What do you compare each tech's Efficiency to?",
      "options": [
        "At or above 110%",
        "At or above the site target",
        "At or above 75%",
        "100% or close to it"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "Mileage lines show $0 cost on the All Revenue Report. What does that mean?",
      "options": [
        "A pricing error",
        "Missing parts",
        "A report bug",
        "That is normal"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "The month's numbers look low. What do you check?",
      "options": [
        "The Work In Progress Report for work done but not yet invoiced",
        "The Schedule page",
        "Tech Home",
        "The Fleet Report"
      ],
      "answer": 0
    },
    {
      "type": "signoff",
      "text": "pulls the month's GP and explains the top two drivers to the VP. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "sm10",
  "title": "Clock-ins and Samsara",
  "roles": [
    "Service Manager"
  ],
  "order": 11,
  "level": "Basic",
  "status": "Published",
  "version": 2,
  "days": 14,
  "entry": {
    "title": "Clock-in correction",
    "help": "Enter the date, the tech, and what you corrected.",
    "rows": 1,
    "fields": [
      {
        "label": "Date",
        "type": "date"
      },
      {
        "label": "Tech",
        "type": "text"
      },
      {
        "label": "What you corrected",
        "type": "text"
      }
    ]
  },
  "why": "clock time is how labor gets checked at SO review, and how efficiency and payroll hours are worked out. A bad clock entry left overnight turns into a payroll fix later.",
  "before": [
    "check clock-ins first thing in the morning and again before end of day."
  ],
  "doneRight": "Clock In/Out match Samsara Start/End times for techs at the end of the day, and every correction has a comment (required).",
  "wrong": [
    "A tech clocks in all day to General: coach them to click their Action Item when they start a job (the Tech Clock on and off jobs module).",
    "A tech clocks In/Out of Fullbay before the Start/End of their day. Coach them on the process for clocking in/out in Fullbay based on the Policy and Procedures outlined for techs.",
    "Payroll hours look wrong at the end of a pay period: export timesheets as CSV from the **Office** page and compare before you change anything."
  ],
  "items": [
    {
      "type": "step",
      "text": "Click **Service**, open **In Process**, and choose **By Tech**. A **red** tech is clocked in but not on an assigned SO. A **green** tech is on an assigned SO."
    },
    {
      "type": "step",
      "text": "For every red tech, ask what they are working on and get them onto the right SO."
    },
    {
      "type": "step",
      "text": "Click **Office**, then the **Timesheets** tab. Filter by today's date, then by each employee you want to check."
    },
    {
      "type": "step",
      "text": "Look for entries that don't make sense: a missing clock-out, time sitting in **General** that should be on an SO, or time on the wrong SO."
    },
    {
      "type": "step",
      "text": "Verify that the **Clock In/Out** follow the Samsara **Start/End** times."
    },
    {
      "type": "step",
      "text": "Fix an entry using **Clock In/Out** and add a **Comment** (required) that says what you changed and why."
    },
    {
      "type": "step",
      "text": "Tell the tech what you corrected so it doesn't repeat."
    },
    {
      "type": "quiz",
      "q": "On In Process, By Tech, a tech shows red. What does that mean?",
      "options": [
        "Clocked in but not on an assigned SO",
        "On an assigned SO",
        "Clocked out",
        "On vacation"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "Where do you check a tech's timesheet entries?",
      "options": [
        "Tech Home",
        "The Schedule page",
        "Office, then the Timesheets tab",
        "The Fleet Report"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "What should a tech's Clock In/Out match?",
      "options": [
        "The SO's estimate",
        "The Samsara Start/End times",
        "The customer's hours",
        "The Service Advisor's schedule"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "You fix a clock entry. What else is required?",
      "options": [
        "A text to the customer",
        "A new SO",
        "Nothing",
        "A Comment that says what you changed and why"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "A tech clocks in all day to General. What do you coach?",
      "options": [
        "Click their Action Item when they start a job",
        "Clock out at lunch only",
        "Ask Parts to clock them in",
        "Leave it in General"
      ],
      "answer": 0
    },
    {
      "type": "signoff",
      "text": "finds and corrects a clock-in error the same day. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "sm11",
  "title": "SO report and accountability",
  "roles": [
    "Service Manager"
  ],
  "order": 12,
  "level": "Basic",
  "status": "Published",
  "version": 2,
  "days": 14,
  "entry": {
    "title": "Weekly SO review",
    "help": "Enter the date of the review and how many SOs you assigned an owner.",
    "rows": 1,
    "fields": [
      {
        "label": "Review date",
        "type": "date"
      },
      {
        "label": "SOs assigned an owner",
        "type": "text"
      }
    ]
  },
  "why": "finished work that isn't invoiced is money sitting on the shelf. A daily report review with a named owner on every item is how it gets moving.",
  "before": [
    "review the SO for notes that indicate why the SO hasn’t been reviewed/invoiced. If there are no notes, complete the following steps."
  ],
  "doneRight": "every old SO has an owner and a date, and the list is shorter each week.",
  "wrong": [
    "The Age column exports as text like \"103d 10h\" and won't sort or count. Convert it to days before you count rows over 2 days.",
    "Work In Progress Details times out on a big shop: narrow the date range."
  ],
  "items": [
    {
      "type": "step",
      "text": "Open the **Work In Progress Report**. It splits open SOs into Pending Auth, Incomplete, and Complete-not-invoiced."
    },
    {
      "type": "step",
      "text": "Mark every SO older than 2 days."
    },
    {
      "type": "step",
      "text": "For each marked SO, write the reason (waiting on a part, waiting on authorization, waiting on review, tech hasn't completed) and the **owner**: tech, advisor, parts, or biller."
    },
    {
      "type": "step",
      "text": "Meet with the VP. Go down the list one SO at a time and agree a **due date** with each owner."
    },
    {
      "type": "step",
      "text": "Leave a note on the SO with the owner and agreed upon due date."
    },
    {
      "type": "step",
      "text": "Next week, run the same two reports (the **Work In Progress Report** and the **Employee Statistics Report**) and check each item off. Anything still open gets a conversation, not just a new due date."
    },
    {
      "type": "quiz",
      "q": "How does the Work In Progress Report split open SOs?",
      "options": [
        "By tech and by customer",
        "Pending Auth, Incomplete, and Complete-not-invoiced",
        "Paid and unpaid",
        "Labor and parts"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "For each SO older than 2 days, what do you write?",
      "options": [
        "The customer's phone number",
        "The invoice total",
        "The reason and the owner",
        "The tech's Efficiency"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "Where do you record the owner and agreed due date?",
      "options": [
        "In a note on the SO",
        "In a text to the customer",
        "On the Schedule page",
        "Nowhere; just say it"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "Next week, an item is still open. What happens?",
      "options": [
        "Give it a new due date",
        "Delete the SO",
        "Invoice it as is",
        "It gets a conversation, not just a new due date"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "The Age column exports as text like \"103d 10h\". What do you do?",
      "options": [
        "Count it as is",
        "Convert it to days before you count rows over 2 days",
        "Ignore the column",
        "Ask the customer"
      ],
      "answer": 1
    },
    {
      "type": "signoff",
      "text": "runs the weekly SO report review with techs, advisors, parts and billers and assigns an owner. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "sm12",
  "title": "Performance, discipline and monthly 1-on-1s",
  "roles": [
    "Service Manager"
  ],
  "order": 13,
  "level": "Basic",
  "status": "Published",
  "version": 2,
  "days": 30,
  "entry": {
    "title": "1-on-1 dates",
    "help": "Enter the dates only. Keep the notes themselves in your own records, not in this app.",
    "rows": 1,
    "fields": [
      {
        "label": "1-on-1 date",
        "type": "date"
      },
      {
        "label": "Corrective conversation date",
        "type": "date"
      }
    ]
  },
  "why": "a tech who sees their own numbers and knows what you expect improves faster than one who hears about it only when something is wrong. Writing it down protects both of you.",
  "before": [
    "hold one 1-on-1 per tech per month. Fullbay supplies the numbers. The conversation and the write-up are yours."
  ],
  "doneRight": "each tech has a dated note for the month, and every note names a next check date.",
  "wrong": [
    "The tech disputes a number: pull up the clocked hours and the SO together and go through it line by line.",
    "Efficiency looks low because the tech was waiting on parts: check the SO's parts history before you blame the tech."
  ],
  "items": [
    {
      "type": "step",
      "text": "Before the meeting, open the **Employee Statistics Report** for the month and find the tech. Note Efficiency, Utilization and Revenue."
    },
    {
      "type": "step",
      "text": "Compare each number to the site targets."
    },
    {
      "type": "step",
      "text": "Open the **Clocked Hours Report** and the **Completed Hours Report** for the same tech. Look for clock-ins that don't match completed work."
    },
    {
      "type": "step",
      "text": "Open the tech's SOs from the month and pick two good ones and, if needed, one that needs work."
    },
    {
      "type": "step",
      "text": "In the meeting, have the tech open **Tech Home** and look at their own stats with you. Start with what went well."
    },
    {
      "type": "step",
      "text": "Agree one or two specific things to change and the date you will check them."
    },
    {
      "type": "step",
      "text": "Write it down the same day: date, the numbers you looked at, what was agreed, and the check date. A short form is enough."
    },
    {
      "type": "step",
      "text": "For a rule that was broken (not just a number that was low), write what happened, what was said to the tech, and what happens next."
    },
    {
      "type": "step",
      "text": "Cover the month's incentive results and set goals as needed for improvement."
    },
    {
      "type": "quiz",
      "q": "How often do you hold a 1-on-1 with each tech?",
      "options": [
        "Once a year",
        "Once per tech per month",
        "Only when something is wrong",
        "Every day"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "Which report shows a tech's Efficiency, Utilization and Revenue?",
      "options": [
        "Fleet Report",
        "Text Messages Report",
        "Employee Statistics Report",
        "All Revenue Report"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "Which reports show clock-ins that don't match completed work?",
      "options": [
        "The Clocked Hours Report and the Completed Hours Report",
        "The Fleet Report and the PMs tab",
        "The Text Messages Report",
        "The All Revenue Report"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "When do you write the 1-on-1 down?",
      "options": [
        "At the end of the quarter",
        "Only if the tech disagrees",
        "Never; it's verbal",
        "The same day"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "A tech's Efficiency looks low because they were waiting on parts. What do you do first?",
      "options": [
        "Write them up",
        "Check the SO's parts history before you blame the tech",
        "Lower their target",
        "Ignore it"
      ],
      "answer": 1
    },
    {
      "type": "signoff",
      "text": "holds a documented 1-on-1 and one documented corrective conversation. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "sm13",
  "title": "PM tracking program",
  "roles": [
    "Service Manager"
  ],
  "order": 14,
  "level": "Basic",
  "status": "Published",
  "version": 3,
  "days": 14,
  "entry": {
    "title": "PM due list",
    "help": "Enter the week you ran the PM due list and how many due units you got scheduled.",
    "rows": 1,
    "fields": [
      {
        "label": "Week of",
        "type": "date"
      },
      {
        "label": "Due units scheduled",
        "type": "text"
      }
    ]
  },
  "why": "PMs are steady, predictable work. Units that fall past due are lost jobs and unhappy customers. You own the program; the advisors check it at intake.",
  "before": [
    "PMs only work if the setup was done in this order: **Components & Systems**, then **Unit Types**, then **PMs**. If a unit shows no PMs, the setup is where to look first."
  ],
  "doneRight": "the Fleet Report shows fewer past-due units each week, and every due PM has an SO.",
  "wrong": [
    "A new PM doesn't show on a unit: check the unit's Type is checked on the PM, then use **Add to Units**.",
    "A PM was done but still shows due: use **Update Last Performed** to enter the date and mileage or hours."
  ],
  "items": [
    {
      "type": "step",
      "text": "Click **Service**, then the **PMs** tab. It shows units with a PM coming due or past due."
    },
    {
      "type": "step",
      "text": "Open **Reporting** and run the **Fleet Report**. Each unit shows as current, due in 7 days, or past due. A PM never performed shows as past due."
    },
    {
      "type": "step",
      "text": "Select the units that are due, and create the SOs from the PMs tab. It creates one SO per unit; if a unit has several PMs due they combine on one SO."
    },
    {
      "type": "step",
      "text": "Hand each new SO to the advisor to schedule (the Service Advisor Dispatch and schedule module)."
    },
    {
      "type": "step",
      "text": "Check for units with no tracking: open the unit, then the **Components & PMs** tab, and confirm the PM is tracked by mileage or hours. If it isn't, turn it on (the Service Advisor Turn on Track PMs module)."
    },
    {
      "type": "step",
      "text": "To put a PM on many customer units at once, select the units and choose **Add PM Service** from **Batch Actions**."
    },
    {
      "type": "step",
      "text": "To add or change a PM for a whole type of unit, open the PM, set its interval, check the Unit Types, **Save**, then click **Add to Units**. !!WARNING: This overwrites any custom changes made on individual units and cannot be reversed; you will lose all custom unit configuration.!!"
    },
    {
      "type": "step",
      "text": "Each week, count how many PMs are past due and compare with last week."
    },
    {
      "type": "quiz",
      "q": "Where do you see units with a PM coming due or past due?",
      "options": [
        "Tech Home",
        "Service, then the PMs tab",
        "The Timesheets tab",
        "The Text Messages Report"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "On the Fleet Report, how does a PM that was never performed show?",
      "options": [
        "Current",
        "Due in 7 days",
        "Past due",
        "It doesn't show"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "A unit has several PMs due. You create SOs from the PMs tab. What happens?",
      "options": [
        "They combine on one SO",
        "One SO per PM",
        "Nothing; do it by hand",
        "The PMs are deleted"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "A PM was done but still shows due. What do you use?",
      "options": [
        "Add to Units",
        "Batch Actions",
        "Delete the PM",
        "Update Last Performed"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "What does Add to Units do to custom changes made on individual units?",
      "options": [
        "Keeps them",
        "Overwrites them",
        "Emails them to the customer",
        "Moves them to Pending"
      ],
      "answer": 1
    },
    {
      "type": "signoff",
      "text": "produces the PM due list and gets each due unit scheduled. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "sm14",
  "title": "DIR and inspection on every SO",
  "roles": [
    "Service Manager"
  ],
  "order": 15,
  "level": "Basic",
  "status": "Published",
  "version": 3,
  "days": 14,
  "soCount": 10,
  "why": "DIR — Diagnose, Inspect, Repair — this is the core of who we are. Customers count on us to inspect their vehicles and keep them safe, and a thorough inspection surfaces the legitimate work a truck actually needs.",
  "before": [
    "You can review SOs on the Service page (see the SO review module)."
  ],
  "doneRight": "Every SO had an inspection · every inspection had a call · every approval is in writing on the SO.",
  "wrong": [
    "No inspection on the SO is a process failure, not a paperwork failure.",
    "A tech with low RPH and few findings has an inspection problem, not a speed problem.",
    "Work found but not called on is lost. Work called on but not approved is lost. Work approved but not invoiced is lost."
  ],
  "items": [
    {
      "type": "step",
      "text": "Diagnose the stated complaint properly — no guess-and-replace."
    },
    {
      "type": "step",
      "text": "Inspect the whole unit while it is down, including PM."
    },
    {
      "type": "step",
      "text": "Repair so it holds. Quality the first time."
    },
    {
      "type": "step",
      "text": "DIR runs on every SO, every visit — not just the big ones."
    },
    {
      "type": "step",
      "text": "Spot-check SOs for a completed inspection and a documented diagnosis."
    },
    {
      "type": "step",
      "text": "Required call after every inspection — tech briefs the manager."
    },
    {
      "type": "step",
      "text": "Tech and manager shape the repair plan together."
    },
    {
      "type": "step",
      "text": "Manager secures the customer's approval before work proceeds."
    },
    {
      "type": "step",
      "text": "Log what the customer declined — it is pipeline for the next touch on the unit."
    },
    {
      "type": "step",
      "text": "Track approval rate on findings and time from inspection to approval."
    },
    {
      "type": "quiz",
      "q": "What does DIR stand for?",
      "options": [
        "Dispatch, Invoice, Review",
        "Diagnose, Inspect, Repair",
        "Diagnose, Invoice, Repair",
        "Drive, Inspect, Return"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "Which SOs get DIR?",
      "options": [
        "Only the big ones",
        "Only PM services",
        "Every SO, every visit",
        "Only when the customer asks"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "An SO has no inspection. What kind of failure is it?",
      "options": [
        "A process failure, not a paperwork failure",
        "A paperwork failure only",
        "Not a failure if the repair was done",
        "A parts failure"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "Who secures the customer's approval before work proceeds?",
      "options": [
        "The tech",
        "Parts",
        "The customer's driver",
        "The manager"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "A tech has low RPH and few findings. What kind of problem is it?",
      "options": [
        "A speed problem",
        "A parts problem",
        "An inspection problem, not a speed problem",
        "A scheduling problem"
      ],
      "answer": 2
    },
    {
      "type": "signoff",
      "text": "spot-checks 10 SOs for a completed inspection and a documented diagnosis. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
}
);
