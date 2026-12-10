// FleetSpan University — starter modules every new employee takes first (role modules unlock after these). One object per module; see modules/README.md for the format.
FSU_MODULES.push(
{
  "id": "all2",
  "title": "What is Fullbay",
  "roles": [
    "Tech",
    "Service Advisor",
    "Parts",
    "Service Manager",
    "Operations Director"
  ],
  "allEmployees": true,
  "order": 1,
  "level": "Basic",
  "status": "Published",
  "version": 4,
  "days": 1,
  "soCount": 0,
  "video": "videos/what-is-fullbay.mp4",
  "why": "Fullbay is the system the whole shop runs on. When you know what it does, and what it doesn't, you see why every click you make matters.",
  "before": [
    "You have your own Fullbay login."
  ],
  "doneRight": "You can explain in your own words what Fullbay does for the shop and for the customer.",
  "wrong": [
    "Something in Fullbay doesn't look right: ask your manager or trainer, or ask Spike in the Get help with Spike module."
  ],
  "sources": [
    {
      "title": "What is Fullbay",
      "url": "https://help.fullbay.com/en/articles/11626773-what-is-fullbay"
    }
  ],
  "items": [
    {
      "type": "step",
      "text": "Fullbay is repair shop software built for the heavy-duty industry. It runs in the cloud, so you can use it on a computer, phone or tablet."
    },
    {
      "type": "step",
      "text": "Everything about the customer lives in Fullbay: customers, units, contacts, service history and PM programs."
    },
    {
      "type": "step",
      "text": "Work moves one way: a service request comes in, becomes a Service Order, and comes out the other end as an accurate invoice."
    },
    {
      "type": "step",
      "text": "Every tech has their own login. Techs clock in and document their work on a phone or tablet, and the shop sees productivity in real time."
    },
    {
      "type": "step",
      "text": "Customers have their own portal. They can create service requests, watch repairs in real time, see service history, authorize repairs and pay invoices."
    },
    {
      "type": "step",
      "text": "Fullbay is not an accounting or payroll system. It tracks your working hours on a timesheet; payroll is done in a separate system."
    },
    {
      "type": "quiz",
      "q": "What is Fullbay?",
      "options": [
        "Accounting software",
        "Repair shop software built for the heavy-duty industry",
        "A payroll system",
        "A parts catalog"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "Where can you use Fullbay?",
      "options": [
        "Only on the shop computer",
        "Only at the front desk",
        "On a computer, phone or tablet",
        "Only on a laptop"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "A service request goes into Fullbay. What comes out the other end?",
      "options": [
        "An invoice",
        "A paycheck",
        "A parts order",
        "A warranty claim"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "What can customers do in their portal?",
      "options": [
        "Change your clocked hours",
        "Assign techs",
        "Edit inspection results",
        "Authorize repairs and pay invoices"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "Fullbay is NOT which of these?",
      "options": [
        "Repair shop software",
        "A payroll system",
        "Cloud-based",
        "A place to clock in"
      ],
      "answer": 1
    },
    {
      "type": "signoff",
      "text": "You explain to your manager or trainer how a job moves through Fullbay, from service request to invoice."
    }
  ]
},
{
  "id": "all1",
  "title": "Translate Fullbay to Spanish",
  "roles": [
    "Tech",
    "Service Advisor",
    "Parts",
    "Service Manager",
    "Operations Director"
  ],
  "allEmployees": true,
  "order": 2,
  "level": "Basic",
  "status": "Published",
  "version": 5,
  "days": 7,
  "soCount": 0,
  "video": "videos/translate-fullbay-to-spanish.mp4",
  "why": "You do your best work when you can read the screen easily. Your browser can show Fullbay in Spanish so every step is clear.",
  "before": [
    "You are logged in to Fullbay.",
    "You know which device and browser you use. Pick it at the top of the steps, and you only see the steps for your device."
  ],
  "doneRight": "Fullbay shows in Spanish on every page you open, and you can find your SOs, buttons and tabs.",
  "wrong": [
    "A word looks wrong: browser translation isn't always 100% accurate. Ask your manager or trainer, or Spike in the Get help with Spike module, what it means.",
    "Safari on your iPhone or iPad stops translating when you go to a new page: tap **aA** > **Translate to Spanish** again.",
    "You need English again: repeat the steps and pick English."
  ],
  "devices": [
    {
      "id": "ios-safari",
      "label": "Safari on an iPhone or iPad"
    },
    {
      "id": "ios-chrome",
      "label": "Chrome on an iPhone or iPad"
    },
    {
      "id": "pc",
      "label": "Chrome on a PC"
    },
    {
      "id": "mac",
      "label": "Safari on a Mac"
    },
    {
      "id": "android",
      "label": "Chrome on an Android phone or tablet"
    }
  ],
  "sources": [
    {
      "title": "Changing the Language on your PC/Mac",
      "url": "https://help.fullbay.com/en/articles/12061978-changing-the-language-on-your-pc-mac"
    },
    {
      "title": "Translate pages and change Chrome languages (Android, Google Chrome Help)",
      "url": "https://support.google.com/chrome/answer/173424?hl=en&co=GENIE.Platform%3DAndroid"
    },
    {
      "title": "Translate pages and change Chrome languages (iPhone and iPad, Google Chrome Help)",
      "url": "https://support.google.com/chrome/answer/173424?co=GENIE.Platform%3DiOS&hl=en"
    },
    {
      "title": "Translate Webpages in Safari on iPhone and iPad (MacRumors)",
      "url": "https://www.macrumors.com/how-to/safari-webpage-translation-ios/"
    }
  ],
  "items": [
    {
      "type": "step",
      "text": "In Chrome, click the menu button (3 vertical dots) in the top right corner.",
      "device": "pc"
    },
    {
      "type": "step",
      "text": "Select **Settings**.",
      "device": "pc"
    },
    {
      "type": "step",
      "text": "Select **Languages** from the left menu.",
      "device": "pc"
    },
    {
      "type": "step",
      "text": "Under **Preferred Languages**, click **Add Languages**, find Spanish, and click **Add**.",
      "device": "pc"
    },
    {
      "type": "step",
      "text": "Scroll down to the **Google Translate** section and turn on Google Translate if it isn't on already.",
      "device": "pc"
    },
    {
      "type": "step",
      "text": "In the **Translate into this language** menu, select Spanish.",
      "device": "pc"
    },
    {
      "type": "step",
      "text": "Go back to Fullbay. Right-click anywhere on the page and select **Translate to** Spanish.",
      "device": "pc"
    },
    {
      "type": "step",
      "text": "Click the **Google Translate** button to the right of the address bar, click the menu button (3 vertical dots), and select **Always translate English**. Every Fullbay page you open now shows in Spanish.",
      "device": "pc"
    },
    {
      "type": "step",
      "text": "From the top ribbon, click **View**, hover over **Translation**, select **Translate to Spanish**, then click **Enable Translation**.",
      "device": "mac"
    },
    {
      "type": "step",
      "text": "On your Android phone or tablet, open Chrome. Tap **More** (3 dots), then **Settings**.",
      "device": "android"
    },
    {
      "type": "step",
      "text": "Tap **Languages**.",
      "device": "android"
    },
    {
      "type": "step",
      "text": "Under **Chrome's language**, tap **Add language** and select Spanish (Español). Chrome restarts when the language downloads.",
      "device": "android"
    },
    {
      "type": "step",
      "text": "Open Fullbay. In the notification at the top of the screen, tap Spanish. If no notification appears, tap **More**, then **Translate**.",
      "device": "android"
    },
    {
      "type": "step",
      "text": "To keep every page in Spanish, go to **Settings** > **Languages** > **Advanced** > **Automatically translate these languages**. Tap **Add language** and select English.",
      "device": "android"
    },
    {
      "type": "step",
      "text": "Open the **Settings** app and go to **General** > **Language & Region**.",
      "device": "ios-safari"
    },
    {
      "type": "step",
      "text": "Tap **Add Language...** and select Spanish. When asked, keep your current language as the main one. This adds Spanish as a translation option.",
      "device": "ios-safari"
    },
    {
      "type": "step",
      "text": "Open Fullbay in Safari. Tap the **aA** button at the left of the address bar and choose **Translate to Spanish**.",
      "device": "ios-safari"
    },
    {
      "type": "step",
      "text": "If asked, tap **Enable Translation**.",
      "device": "ios-safari"
    },
    {
      "type": "step",
      "text": "Open Fullbay in Chrome. At the top, select Spanish. If you don't see **Translate**, tap **More**, then **Translate**.",
      "device": "ios-chrome"
    },
    {
      "type": "step",
      "text": "To keep it in Spanish, tap the **Settings** icon at the top after the page translates, then tap **Always translate English**.",
      "device": "ios-chrome"
    },
    {
      "type": "step",
      "text": "Open Fleetspan University. Your browser translates your training the same way, so every module shows in Spanish too."
    },
    {
      "type": "quiz",
      "q": "What is the goal of this module?",
      "options": [
        "Fullbay shows in Spanish on every page you open",
        "Fullbay prints invoices in Spanish",
        "Only Spike answers in Spanish",
        "Your paycheck shows in Spanish"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "A translated word looks wrong. Why?",
      "options": [
        "Fullbay is broken",
        "Browser translation isn't always 100% accurate",
        "Your login expired",
        "You picked the wrong SO"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "You need Fullbay in English again. What do you do?",
      "options": [
        "Call IT",
        "Delete your browser",
        "Repeat the steps and pick English",
        "Log out for a day"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "After you translate Fullbay, what happens to Fleetspan University?",
      "options": [
        "Nothing, it stays in English",
        "It stops working",
        "It asks for a new password",
        "Your training shows in Spanish too"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "A word looks wrong and you are not sure what it means. Who can you ask?",
      "options": [
        "Your manager or trainer, or Spike",
        "The customer",
        "Nobody",
        "Parts"
      ],
      "answer": 0
    },
    {
      "type": "signoff",
      "text": "You show your manager or trainer Fullbay translated to Spanish on your own device."
    }
  ]
},
{
  "id": "all3",
  "title": "Tech Home and your Details",
  "roles": [
    "Tech",
    "Service Advisor",
    "Parts",
    "Service Manager",
    "Operations Director"
  ],
  "allEmployees": true,
  "order": 3,
  "level": "Basic",
  "status": "Published",
  "version": 3,
  "days": 1,
  "soCount": 0,
  "video": "videos/tech-home-and-your-details.mp4",
  "why": "Tech Home is where your work lives. Your Details tab keeps your phone, address and notifications right so the shop can reach you.",
  "before": [
    "You are logged in to Fullbay."
  ],
  "doneRight": "Your phone number, address and notifications are current, and you can find your assigned work by status.",
  "wrong": [
    "You need to change your email: you can't do it yourself, because it is your login name. Ask an administrator.",
    "You can't change your notifications: your role may not allow it. Ask your manager or trainer.",
    "You forgot your password: use **Forgot Password** on the login page.",
    "You can't clock into an Action Item: it may still be in **Waiting On Parts Pricing & Authorization**. You can only clock in once it is in **Diagnose** or **Repair**."
  ],
  "sources": [
    {
      "title": "Tech Home",
      "url": "https://help.fullbay.com/en/articles/11832838-tech-home"
    },
    {
      "title": "Update My Password and Profile",
      "url": "https://help.fullbay.com/en/articles/12036332-update-my-password-and-profile"
    }
  ],
  "items": [
    {
      "type": "step",
      "text": "Open **Tech Home**. Every Fullbay user has one."
    },
    {
      "type": "step",
      "text": "Look at the header at the top. It shows your **Efficiency** and **Utilization** for today. If you are not a tech, your Efficiency may not have values."
    },
    {
      "type": "step",
      "text": "Find the tabs: **SOs**, **Returns**, **Stats** and **Details**. Some techs also see **Open SOs**."
    },
    {
      "type": "step",
      "text": "On the **SOs** tab, pick a view from the drop-down. **By SO Status** sorts your work into **Diagnose**, **Waiting On Parts Pricing & Authorization** and **Repair**."
    },
    {
      "type": "step",
      "text": "Open the **Details** tab and click **Edit**. The **Employee Information** window opens on the right."
    },
    {
      "type": "step",
      "text": "Update your home and cell phone numbers, preferred method of contact, address, password or profile picture."
    },
    {
      "type": "step",
      "text": "Click **Save**."
    },
    {
      "type": "step",
      "text": "Under **Notification Preferences**, set your pop-up and email notifications and your **Do Not Disturb Hours**."
    },
    {
      "type": "quiz",
      "q": "Where do you update your phone number and address?",
      "options": [
        "The SOs tab",
        "The Details tab of Tech Home",
        "The Stats tab",
        "Spike"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "You made changes in Employee Information. What do you click?",
      "options": [
        "Save",
        "Close",
        "Diagnosed",
        "Edit"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "You need to change your email address. What do you do?",
      "options": [
        "Change it on the Details tab",
        "Ask Spike to change it",
        "Ask an administrator, because it is your login name",
        "Create a new login"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "In which section can you NOT clock into an Action Item?",
      "options": [
        "Diagnose",
        "Repair",
        "Access Items",
        "Waiting On Parts Pricing & Authorization"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "Where do you set Do Not Disturb Hours?",
      "options": [
        "The Stats tab",
        "Notification Preferences on the Details tab",
        "The Returns tab",
        "The Schedule"
      ],
      "answer": 1
    },
    {
      "type": "signoff",
      "text": "You show your manager or trainer the changes you made to your employee profile on the **Details** tab."
    }
  ]
},
{
  "id": "all7",
  "title": "Complete the SO: Complaint, Cause, Correction",
  "roles": [
    "Tech",
    "Service Advisor",
    "Parts",
    "Service Manager",
    "Operations Director"
  ],
  "allEmployees": true,
  "order": 4,
  "level": "Basic",
  "status": "Published",
  "version": 3,
  "days": 1,
  "soCount": 3,
  "customers": true,
  "video": [
    {
      "title": "Complaint and Cause",
      "src": "videos/complete-the-so-part-1-complaint-and-cause.mp4"
    },
    {
      "title": "Correction",
      "src": "videos/complete-the-so-part-2-correction.mp4"
    }
  ],
  "why": "The SO is the shop's legal and financial record of the job. The customer reads the 3 Cs on the invoice to decide whether to pay it, a warranty claim lives or dies on them, and the next tech who touches the unit reads them to know what was already done. No clear Complaint: the tech chases the wrong problem. No Cause: the customer sees parts and hours with no reason and payment slows down. No Correction: nobody can prove the work was done. Three short, specific lines per Action Item protect the revenue, the customer relationship and the tech.",
  "before": [
    "You can log in to Fullbay and open a Service Order.",
    "You know your role's part of the SO workflow (Create → Diagnose → Price Parts → Authorize → Order Parts → Repair → Invoice).",
    "One complaint = one Action Item. If the customer reports three problems, the SO gets three Action Items, each with its own 3 Cs."
  ],
  "doneRight": "Every Action Item has a Complaint, a Cause, a Recommended Service and an Actual Service before it is marked Corrected. One complaint per Action Item; extra findings are their own Action Items. The Cause names a test or inspection; the Correction names the fix and how it was verified. A customer can read the invoice and understand what was wrong, why, and what was done, with no phone call.",
  "wrong": [
    "Complaint is vague (\"check truck\"): the tech asks the Service Advisor to call the customer or driver and rewrite it before diagnosing.",
    "Tech finds a different problem than the complaint: write what you found in the Cause; add a new Action Item for any extra work. The Service Advisor gets approval before it's done.",
    "Customer declines the repair: the Service Advisor moves it to **Pending Repairs** so it isn't lost. Don't delete it.",
    "Action Item already marked Corrected with no Correction: the Service Manager rolls it back with the **Service Status** drop-down on the Action Item header (needs the permission) so the tech can fix **Actual Service** before invoicing.",
    "Parts landed on the wrong Action Item: Parts moves them to the right line before the invoice is created."
  ],
  "sources": [
    {
      "title": "1 | Create a new Service Order",
      "url": "https://help.fullbay.com/en/articles/12061994-1-create-a-new-service-order"
    },
    {
      "title": "2 | Diagnose and Add Parts",
      "url": "https://help.fullbay.com/en/articles/12036616-2-diagnose-and-add-parts"
    },
    {
      "title": "6 | Repair",
      "url": "https://help.fullbay.com/en/articles/12036689-6-repair"
    },
    {
      "title": "Pending Repairs",
      "url": "https://help.fullbay.com/en/articles/12036252-pending-repairs"
    }
  ],
  "items": [
    {
      "type": "step",
      "text": "**Complaint**: what the customer or driver is reporting, in their words, about the symptom, not the fix. It goes in the **Complaint** section of the new SO. The Service Advisor writes it when the SO is created; the tech verifies it. Weak: \"Check truck.\" Strong: \"Driver reports air pressure drops overnight; unit won't build air above 90 psi at idle.\""
    },
    {
      "type": "step",
      "text": "**Cause**: why it is happening, and the test or inspection that proved it. No guess-and-replace. The tech types it in the **Cause** field at Diagnose, plus **Cause Type** if it has a red asterisk. Weak: \"Bad part.\" Strong: \"Performed leak-down test. Found air leak at primary tank drain valve; valve cracked at threads.\""
    },
    {
      "type": "step",
      "text": "**Correction**: what will be done, then what was done and how it was verified. The tech writes the plan in **Recommended Service** at Diagnose (what the customer approves), then what was really done in **Actual Service** at Repair. Weak: \"Fixed.\" Strong: \"Replaced primary tank drain valve. Built air to 120 psi, 15-minute leak-down test, no leaks.\""
    },
    {
      "type": "step",
      "text": "The 3 Cs go in their fields, never in the Action Item **Notes** icon. Notes are shop-only and never print on the estimate or invoice. Add proof with the **Photos** icon; check **For Customer** on a photo to show it in the Customer Portal."
    },
    {
      "type": "step",
      "text": "Write so a customer who has never seen the truck understands it. Spell out abbreviations the first time. PM and Global Service Action Items skip Diagnose by default, but still get an **Actual Service** entry: what was performed and any findings."
    },
    {
      "type": "step",
      "text": "Click the **wrench** icon (**Clean up text with AI**) on the field to clean up your wording, then read it again. It must still say what you found, what you did and how you verified it."
    },
    {
      "type": "step",
      "text": "Service Advisor: click the **+** icon at the top of the screen and select **Service Order**. Fill in **Who is the customer?**, **Who is Requesting Service?** and **Which unit needs service?**, then the unit's **Mileage**."
    },
    {
      "type": "step",
      "text": "Service Advisor: click the **Complaint** section. Type each complaint in the customer's words. Each one becomes its own Action Item. You can also pick from the **Add Access/Return Item**, **Unit PM**, **Pending Repair** or **Global Service** drop-down."
    },
    {
      "type": "step",
      "text": "Service Advisor: for each complaint, select a **Component & System**, assign the **SOAI Technician**, and enter **Invoiced Hours** and the **Labor Rate**."
    },
    {
      "type": "step",
      "text": "Service Advisor: check **Pre-authorized** only if the customer has already approved that work. Use **Skip-diagnosis** only for standard work that needs no diagnosis (Global Services and PMs default to it). Click **Create** or **Create & Capture Signature**."
    },
    {
      "type": "step",
      "text": "Service Advisor: customer calls with a new problem mid-job? Add it as a new complaint on the same SO. It lands as its own Action Item below the last complaint. Never bury it in an existing one."
    },
    {
      "type": "step",
      "text": "Tech, Diagnose: on **Tech Home**, under **Diagnose**, click the SO, then click the Action Item. It turns green when it is tracking your time. Read the Complaint and confirm it. If it's wrong or vague, tell the Service Advisor before you diagnose."
    },
    {
      "type": "step",
      "text": "Tech, Diagnose: type what you found, and the test that proved it, in the **Cause** field. If **Cause Type** has a red asterisk, pick one from the drop-down. If you see a **Procedures** button, complete the procedures. Anything in orange is incomplete."
    },
    {
      "type": "step",
      "text": "Tech, Diagnose: choose the **Component** and **System**, then type the planned fix in **Recommended Service**. Add the parts the repair needs, then click **Mark Action Item # As Diagnosed**."
    },
    {
      "type": "step",
      "text": "Tech, Diagnose: found something else during inspection? It gets its own Action Item. An inspection procedure marked **Defective** creates one automatically. Never add unrelated work to the original complaint."
    },
    {
      "type": "step",
      "text": "Tech, Repair: once the work is authorized and parts are in, the SO shows on **Tech Home** under **Repair**. Click the SO, then the Action Item, so it tracks your time."
    },
    {
      "type": "step",
      "text": "Tech, Repair: type what you actually did, and how you verified it, in **Actual Service**. **Copy Recommendation** copies your Recommended Service. Use it only if that is exactly what you did, then add the verification. Enter **Mileage** if the field is required."
    },
    {
      "type": "step",
      "text": "Tech, Repair: check that every part you used is on this Action Item, then click **Mark Action Item # as Corrected**. When every Action Item is corrected (and reviewed, if your shop uses the Review step), the SO shows as **Ready To Invoice** under **Recent Completed Services** on the Service home page."
    },
    {
      "type": "step",
      "text": "Service Manager: open each SO in **Ready To Invoice** and read every Action Item's Complaint → Cause → Actual Service as if you were the customer. Anything vague goes back to the tech: use the **Service Status** drop-down on the Action Item header to roll it back (needs the permission), and tell the tech what to fix."
    },
    {
      "type": "step",
      "text": "Parts and Parts Runners: attach parts to the Action Item they belong to, never a different line. A part on the wrong line makes that line's Cause and Correction look wrong on the invoice."
    },
    {
      "type": "step",
      "text": "Biller: preview the invoice before **Create Invoice**. If any line is missing a Cause or Actual Service, or reads as \"fixed,\" send it back to the Service Manager. Don't invoice an incomplete story."
    },
    {
      "type": "quiz",
      "q": "A customer reports three separate problems. How many Action Items should the SO have?",
      "options": [
        "One, with all three listed",
        "Three, one per complaint",
        "Two, grouped by system",
        "Whatever the tech decides"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "Which is the best Complaint?",
      "options": [
        "\"Replace brake pads\"",
        "\"Check truck\"",
        "\"Driver reports brakes squeal when stopping\""
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "What must a strong Cause include?",
      "options": [
        "The test or inspection that proved the problem",
        "The part number ordered",
        "The customer's PO number",
        "The tech's estimated hours"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "During inspection you find a cracked air line unrelated to the complaint. What do you do?",
      "options": [
        "Fix it under the original Action Item",
        "Ignore it, it wasn't requested",
        "Write it up as its own Action Item for approval"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "Where does the tech write what was actually done to fix the unit?",
      "options": [
        "The Action Item Notes icon",
        "The Actual Service field, before clicking Mark Action Item # as Corrected",
        "The Recommended Service field, after the invoice is sent",
        "The Complaint section"
      ],
      "answer": 1
    },
    {
      "type": "signoff",
      "text": "You complete or review the 3 Cs your role's way on 3 SOs with no help: a clear Complaint, Cause and Actual Service on every Action Item you touched (Techs and Service Advisors), parts on the right lines (Parts), or every Action Item checked before it goes to invoice (Service Managers, Billers and Operations Directors)."
    }
  ]
},
{
  "id": "all5",
  "title": "Leave a note on an SO",
  "roles": [
    "Tech",
    "Service Advisor",
    "Parts",
    "Service Manager",
    "Operations Director"
  ],
  "allEmployees": true,
  "order": 5,
  "level": "Basic",
  "status": "Published",
  "version": 3,
  "days": 1,
  "soCount": 3,
  "video": "videos/leave-a-note-on-an-so.mp4",
  "why": "A note on the SO is how the shop knows what happened on a job. Calls and memory get lost; a note stays on the SO for anyone who opens it later.",
  "before": [
    "You have the SO open."
  ],
  "doneRight": "Anyone who opens the SO later understands what you did or found without calling you.",
  "wrong": [
    "Not sure who will see the note: with **For Customer** unchecked, only the shop sees it. Checked, it shows in the customer's Customer Portal.",
    "Looking for your note on the invoice: notes never appear on the estimate or invoice. The cause and correction go in their own fields."
  ],
  "sources": [
    {
      "title": "Create a New Service Order (Notes sections)",
      "url": "https://help.fullbay.com/en/articles/12061994-1-create-a-new-service-order"
    }
  ],
  "items": [
    {
      "type": "step",
      "text": "Open the SO."
    },
    {
      "type": "step",
      "text": "Click the **Notes** icon at the top left of the SO."
    },
    {
      "type": "step",
      "text": "Write the note in plain words: what you found, what you did, and what is still open."
    },
    {
      "type": "step",
      "text": "Click the blue **Add Note** button."
    },
    {
      "type": "step",
      "text": "Leave **For Customer** unchecked unless your manager or trainer says the customer should see it."
    },
    {
      "type": "quiz",
      "q": "Where do you add a note to the SO?",
      "options": [
        "The Stats tab",
        "The Note icon at the top left of the SO",
        "Spike",
        "Global Search"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "Who can see an SO note when For Customer is unchecked?",
      "options": [
        "The customer",
        "The vendor",
        "Only the shop",
        "Anyone online"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "You wrote your note. What do you click to add it?",
      "options": [
        "Save",
        "Diagnosed",
        "The blue Add Note button",
        "Close"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "What does checking For Customer do?",
      "options": [
        "Puts the note on the invoice",
        "Emails the vendor",
        "Deletes the note",
        "Lets the customer see the note in their Customer Portal"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "Do SO notes appear on the estimate or invoice?",
      "options": [
        "Yes, always",
        "No",
        "Only on the invoice",
        "Only when printed"
      ],
      "answer": 1
    },
    {
      "type": "signoff",
      "text": "You leave clear notes on 3 SOs that anyone who opens them can act on without asking you."
    }
  ]
},
{
  "id": "all6",
  "title": "Get help with Spike",
  "roles": [
    "Tech",
    "Service Advisor",
    "Parts",
    "Service Manager",
    "Operations Director"
  ],
  "allEmployees": true,
  "order": 6,
  "level": "Basic",
  "status": "Published",
  "version": 3,
  "days": 1,
  "soCount": 0,
  "video": "videos/get-help-with-spike.mp4",
  "why": "Spike is your 24/7 help inside Fullbay. When you're stuck, Spike gets you an answer without stopping the job.",
  "before": [
    "You are logged in to Fullbay."
  ],
  "doneRight": "You get an answer from Spike or a Help & Training article without leaving the job.",
  "wrong": [
    "You can't find what you need: go back to the **Home** tab and start a new chat or a new search.",
    "Spike's answer doesn't match how your shop does it: ask your manager or trainer. Your shop's process comes first."
  ],
  "sources": [
    {
      "title": "Navigating Spike",
      "url": "https://help.fullbay.com/en/articles/12564280-navigating-spike"
    }
  ],
  "items": [
    {
      "type": "step",
      "text": "Open **Spike**. You can open it from anywhere in Fullbay, at any time."
    },
    {
      "type": "step",
      "text": "Spike opens on the **Home** tab."
    },
    {
      "type": "step",
      "text": "Click **Ask a question**."
    },
    {
      "type": "step",
      "text": "Type your question in your preferred language."
    },
    {
      "type": "step",
      "text": "Spike answers in the same language. Read the answer and follow its steps or links."
    },
    {
      "type": "step",
      "text": "Open the **Help** tab to see all Help & Training content in one place. Use the **search field** to find a topic."
    },
    {
      "type": "step",
      "text": "Inside an article, click the **Table of Contents** to jump to a section, or click a **numbered bubble** to open a related article."
    },
    {
      "type": "step",
      "text": "Open the **Messages** tab to see your recently asked questions and past conversations, and pick up where you left off."
    },
    {
      "type": "quiz",
      "q": "When is Spike available?",
      "options": [
        "Only during shop hours",
        "Only on weekends",
        "Only for managers",
        "24/7"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "Which tab does Spike open on?",
      "options": [
        "Home",
        "Messages",
        "Help",
        "Details"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "You type your question in Spanish. How does Spike answer?",
      "options": [
        "In English only",
        "In Spanish",
        "It can't answer",
        "By email"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "Where do you find your recently asked questions and past conversations?",
      "options": [
        "The Help tab",
        "The Home tab",
        "The Messages tab",
        "The Stats tab"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "What does a numbered bubble in an article do?",
      "options": [
        "Closes Spike",
        "Opens the related article in the Help tab",
        "Rates the article",
        "Prints the article"
      ],
      "answer": 1
    },
    {
      "type": "signoff",
      "text": "You use Spike to answer a question your manager or trainer gives you, then show where that conversation is saved in **Messages**."
    }
  ]
},
{
  "id": "all4",
  "title": "Global Search",
  "roles": [
    "Tech",
    "Service Advisor",
    "Parts",
    "Service Manager",
    "Operations Director"
  ],
  "allEmployees": true,
  "order": 7,
  "level": "Basic",
  "status": "Published",
  "version": 4,
  "days": 1,
  "soCount": 1,
  "video": "videos/global-search.mp4",
  "why": "Global Search is the fastest way to open any SO by its number, without scrolling through lists.",
  "before": [
    "You know the number of the SO you are looking for."
  ],
  "doneRight": "You open any SO in a few seconds using its number.",
  "wrong": [
    "Too many results: filter to Service Orders only.",
    "The SO doesn't come up: check the number with your manager or trainer, and make sure it was created in the correct shop location."
  ],
  "sources": [
    {
      "title": "Service Order Edit Tab",
      "url": "https://help.fullbay.com/en/articles/12062010-service-order-edit-tab"
    }
  ],
  "items": [
    {
      "type": "step",
      "text": "Click into the **Global Search** field at the top of Fullbay."
    },
    {
      "type": "step",
      "text": "Select the **funnel icon** to filter your search."
    },
    {
      "type": "step",
      "text": "Refine the search by checking the Service Orders checkbox."
    },
    {
      "type": "step",
      "text": "Type in the SO number that you are searching for."
    },
    {
      "type": "step",
      "text": "Select the SO from the drop-down to open it."
    },
    {
      "type": "step",
      "text": "Use the same field to find a Customer, Unit or a Service Request quickly."
    },
    {
      "type": "quiz",
      "q": "You know the SO number. What is the fastest way to open it?",
      "options": [
        "Scroll through Tech Home",
        "Global Search",
        "Ask the customer",
        "Ask Parts"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "What do you type into Global Search to find an SO?",
      "options": [
        "The customer's phone number",
        "Your password",
        "The SO number",
        "A part price"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "You get too many results. What do you do?",
      "options": [
        "Check the Service Orders checkbox",
        "Log out",
        "Close Fullbay",
        "Ask Parts"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "How do you open the SO after searching?",
      "options": [
        "Print the results",
        "Select it from the drop-down",
        "Email it",
        "Clock out"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "What else can you find quickly with Global Search?",
      "options": [
        "Your paycheck",
        "Vendor prices only",
        "Your schedule",
        "A Customer, Unit or Service Request"
      ],
      "answer": 3
    },
    {
      "type": "signoff",
      "text": "You open an SO with **Global Search** while your manager or trainer watches."
    }
  ]
}
);
