// Fleetspan University — Parts track. Built from the approved Parts Basic Track Google Doc (Oct 21, 2026); Modules 2-4, 14 and 15 carry over from the Service Advisor track with Parts wording. One object per module; see modules/README.md for the format.
FSU_MODULES.push(
{
  "id": "p5",
  "title": "How an SO moves and where Parts fits",
  "video": "videos/how-an-so-moves-and-where-parts-fits.mp4",
  "roles": [
    "Parts"
  ],
  "order": 5,
  "level": "Basic",
  "status": "Published",
  "version": 2,
  "days": 7,
  "soCount": 3,
  "why": "Every SO has a Parts row on its SO tracker: Quote, Order and Receive. Parts prices the parts, orders them and receives them. Special order parts must be priced, ordered and received before the tech can finish the job, so Parts controls the timeline.",
  "before": [
    "You are logged in to Fullbay."
  ],
  "doneRight": "You can name the step any SO is in and who owns it, and you know which three steps belong to Parts.",
  "wrong": [
    "The SO is waiting on customer approval: you can't order yet. Ask the Service Advisor, not the tech.",
    "A tech asks you to approve extra work: customer approval belongs to the Service Advisor."
  ],
  "sources": [
    {
      "title": "The Service Order Overview",
      "url": "https://help.fullbay.com/en/articles/12036008-the-service-order-overview"
    },
    {
      "title": "Special Order Parts Overview",
      "url": "https://help.fullbay.com/en/articles/12036190-special-order-parts-overview"
    }
  ],
  "items": [
    {
      "type": "step",
      "text": "Learn the SO tracker at the bottom of every SO. It has two rows. The **Service** row: **Assign**, **Diagnose**, **Authorize**, **Repair** and **Invoice**. The **Parts** row: **Quote**, **Order** and **Receive**. The Parts row is your work."
    },
    {
      "type": "step",
      "text": "**Assign:** the Service Advisor creates the SO and assigns a tech. Nothing for Parts yet."
    },
    {
      "type": "step",
      "text": "**Diagnose:** the tech finds the cause, adds the parts the repair needs to the Action Item and clicks **Mark Action Item # As Diagnosed**. Parts not in inventory go straight to the Parts page for a quote."
    },
    {
      "type": "step",
      "text": "**Quote:** the SO shows under **Price Parts** on the Parts page. Parts get a price from the vendor and enter it or request pricing through the vendor portal. This is Parts' first job on the SO."
    },
    {
      "type": "step",
      "text": "**Authorize:** the Service Advisor gets the customer's approval. Parts wait. Nothing is ordered before the customer says yes."
    },
    {
      "type": "step",
      "text": "**Order:** the SO shows under **Order Parts** on the Parts page. Parts orders the parts. This is Parts' second job on the SO."
    },
    {
      "type": "step",
      "text": "**Receive:** the SO shows under **Receive SO Parts** on the Parts page. Parts receives the parts onto the SO when they come in. This is Parts' third job on the SO."
    },
    {
      "type": "step",
      "text": "**Repair:** the tech does the work and clicks **Mark Action Item # as Corrected**. The tech cannot finish while a special order part is still not received."
    },
    {
      "type": "step",
      "text": "**Invoice:** the billing team bills the customer."
    },
    {
      "type": "step",
      "text": "Each step hands the SO to the next person with an alert. Watch your **Parts** alert so no SO sits waiting on you."
    },
    {
      "type": "quiz",
      "q": "Which row of the SO tracker is Parts' work?",
      "options": [
        "The Service row",
        "Neither row",
        "The Parts row",
        "Both rows"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "Which steps are on the Parts row?",
      "options": [
        "Diagnose and Repair",
        "Quote, Order and Receive",
        "Authorize and Invoice",
        "Assign and Repair"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "When can Parts order a special order part?",
      "options": [
        "As soon as the tech adds it",
        "When the tech marks the job Corrected",
        "After the invoice",
        "After the customer authorizes the SO"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "What sends a tech's special order parts to the Parts page for a quote?",
      "options": [
        "The tech clicks Mark Action Item # As Diagnosed",
        "The tech clocks in",
        "The Service Advisor creates the SO",
        "The billing team creates the invoice"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "A special order part is still not received. Who controls when the tech can finish?",
      "options": [
        "The customer",
        "The billing team",
        "Parts"
      ],
      "answer": 2
    },
    {
      "type": "signoff",
      "text": "You walk your manager or trainer through 3 open SOs, naming the step each is in and who owns it. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "p6",
  "title": "Read the tech's part request",
  "video": "videos/read-the-techs-part-request.mp4",
  "roles": [
    "Parts"
  ],
  "order": 7,
  "level": "Basic",
  "status": "Published",
  "version": 3,
  "days": 7,
  "soCount": 5,
  "why": "Techs ask for parts on the Action Item, not by phone, sticky note or chat channel. When you can read their request at a glance, you know what is in stock, what needs a quote, and what to fix before it costs the tech a second trip.",
  "before": [
    "You have finished the How an SO moves and where Parts fits module.",
    "The tech has marked the Action Item **Diagnosed**."
  ],
  "doneRight": "You know which parts are in stock and which need a quote, and every request is clear before you call a vendor.",
  "wrong": [
    "The tech picked an inventory part, but you need to order it instead: click **Unlink** on the part line. It becomes a special order part.",
    "The tech tells you the wrong part is on the job: fix it before you order. Techs are trained to tell Parts first.",
    "The tech wants to quote or order the part themselves: Parts own the quote, order and receive, even if the tech's login allows it."
  ],
  "sources": [
    {
      "title": "2 | Diagnose and Add Parts",
      "url": "https://help.fullbay.com/en/articles/12036616-2-diagnose-and-add-parts"
    },
    {
      "title": "Adding Parts to Your Service Order",
      "url": "https://help.fullbay.com/en/articles/12036133-adding-parts-to-your-service-order"
    }
  ],
  "items": [
    {
      "type": "step",
      "text": "Open the SO and click **Parts List** at the top. You see every part for every Action Item in one place."
    },
    {
      "type": "step",
      "text": "A part the tech picked from the inventory drop-down shows a green checkmark. It is coming from your inventory."
    },
    {
      "type": "step",
      "text": "A part the tech typed in without picking from the drop-down is a special order part. It shows in red with the tag **Needs Quote**."
    },
    {
      "type": "step",
      "text": "Inventory parts show in gray as **Waiting on Authorization** until the customer approves the work."
    },
    {
      "type": "step",
      "text": "Check each request: the description, the quantity, and that it is on the right Action Item."
    },
    {
      "type": "step",
      "text": "If a request isn't clear (no size, an odd quantity), call the tech or leave a note on the SO before you call the vendor."
    },
    {
      "type": "step",
      "text": "Not sure what a color or status means? Click the question mark icon at the top of the **Parts List** tab."
    },
    {
      "type": "quiz",
      "q": "Where do you see every part on the SO in one place?",
      "options": [
        "Tech Home",
        "The Stats tab",
        "Parts List at the top of the SO",
        "The Vendors tab"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "A part on the Parts List shows a green checkmark. What does that mean?",
      "options": [
        "It needs a quote",
        "It is coming from inventory",
        "It was returned",
        "It was invoiced"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "A part shows in red with the tag Needs Quote. What is it?",
      "options": [
        "A special order part that needs pricing",
        "An inventory part",
        "A received part",
        "A returned core"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "A request has no size and an odd quantity. What do you do before calling the vendor?",
      "options": [
        "Guess the size",
        "Order two sizes",
        "Skip the part",
        "Call the tech"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "You need to order a part the tech picked from inventory. What do you click?",
      "options": [
        "Not Needed",
        "Unlink",
        "Remove Quote",
        "Receive"
      ],
      "answer": 1
    },
    {
      "type": "signoff",
      "text": "You check the part requests on 5 SOs and catch anything unclear before you quote it. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "p7",
  "title": "Parts page alerts and tabs",
  "video": "videos/parts-page-alerts-and-tabs.mp4",
  "roles": [
    "Parts"
  ],
  "order": 8,
  "level": "Basic",
  "status": "Published",
  "version": 2,
  "days": 7,
  "soCount": 0,
  "why": "The Parts page is your to-do list. Every SO waiting on Parts shows here, and every SO sitting here is a tech waiting on you.",
  "before": [
    "You are logged in to Fullbay and your role can see the **Parts** page."
  ],
  "doneRight": "No SO sits in **Price Parts**, **Order Parts** or **Receive SO Parts** without your attention, and you know which tech each one is holding up.",
  "wrong": [
    "A yellow alert won't clear: the vendor hasn't answered in the portal yet. Follow up with the vendor by phone."
  ],
  "sources": [
    {
      "title": "Parts Page | Alerts and Tabs",
      "url": "https://help.fullbay.com/en/articles/12062105-parts-page-alerts-and-tabs"
    }
  ],
  "items": [
    {
      "type": "step",
      "text": "Click **Parts** in the left menu to open the Parts home page."
    },
    {
      "type": "step",
      "text": "A red number on **Parts** is the number of SOs ready for parts to be priced or received. A red number also shows when a part is waiting to be returned."
    },
    {
      "type": "step",
      "text": "A yellow number means a quote request sent to a vendor through the vendor portal is still waiting on their answer. It drops off when the vendor responds."
    },
    {
      "type": "step",
      "text": "On the **Parts** tab, work the sections: **Price Parts**, **Order Parts**, **Receive SO Parts**, **Receive PO Parts** and **Return Parts**. **Price Parts on Estimates** lists open Quick Estimates."
    },
    {
      "type": "step",
      "text": "Each line shows the SO number, **Service Writer**, **Lead Tech**, **Parts Manager**, customer, vendor and status, so you know which tech is waiting."
    },
    {
      "type": "step",
      "text": "The other tabs are **Vendors**, **Inventory**, **Part History**, **Cycle Counts**, **Adjustments**, **Purchase Orders** and **Counter Sales**."
    },
    {
      "type": "step",
      "text": "Before you leave each day, make sure no part in **Price Parts** still needs a quote from that day or earlier, so the techs keep moving forward."
    },
    {
      "type": "quiz",
      "q": "What does a red number on Parts mean?",
      "options": [
        "Unpaid invoices",
        "SOs ready for parts to be priced or received, or parts waiting to be returned",
        "Techs clocked in",
        "Vendor quotes waiting on an answer"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "What does a yellow number on Parts mean?",
      "options": [
        "A vendor portal quote request is still waiting on the vendor",
        "A part is overstocked",
        "An SO is overdue",
        "A tech needs help"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "Which section lists SOs with parts that need to be received?",
      "options": [
        "Price Parts",
        "Adjustments",
        "Vendors",
        "Receive SO Parts"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "Each line on the Parts tab shows the Lead Tech. Why does that matter?",
      "options": [
        "So you can clock them in",
        "So you know which tech is waiting on you",
        "So you can see their pay",
        "So you can change their schedule"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "Which section lists SOs that need parts priced?",
      "options": [
        "Receive SO Parts",
        "Return Parts",
        "Price Parts",
        "Counter Sales"
      ],
      "answer": 2
    },
    {
      "type": "signoff",
      "text": "You open the Parts page with your manager or trainer and explain what each alert color and section means, and which tech each open SO is holding up. No part in **Price Parts** still needs a quote from that day or earlier, so the techs keep moving. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "p8",
  "title": "Price special order parts",
  "video": [
    {
      "title": "Part 1 of 2: Marketplace",
      "src": "videos/price-special-order-parts-part-1-marketplace.mp4"
    },
    {
      "title": "Part 2 of 2: Quote card",
      "src": "videos/price-special-order-parts-part-2-quote-card.mp4"
    }
  ],
  "roles": [
    "Parts"
  ],
  "order": 9,
  "level": "Basic",
  "status": "Published",
  "version": 3,
  "days": 14,
  "soCount": 10,
  "why": "The customer can't approve a job that has no price, and the tech can't start the repair until the customer approves. Fast, correct pricing is the first thing Parts does to keep the tech working.",
  "before": [
    "The tech has marked the Action Item **Diagnosed**.",
    "You have checked the part request (see the Read the tech's part request module) and know which vendor to email or call."
  ],
  "doneRight": "Every special order part on the SO has a vendor, a part number and a cost, and nothing is left red in **Needs Quote**.",
  "wrong": [
    "You quoted the wrong vendor: add a new quote from the right vendor, then click **Remove Quote** on the wrong one. **Remove Quote** only shows on special order parts.",
    "A part isn't showing under **Price Parts**: the tech may still be diagnosing the complaint."
  ],
  "sources": [
    {
      "title": "3 | Price Parts",
      "url": "https://help.fullbay.com/en/articles/12036679-3-price-parts"
    },
    {
      "title": "SO Parts | Common Issues",
      "url": "https://help.fullbay.com/en/articles/12036432-service-order-parts-common-issues"
    }
  ],
  "items": [
    {
      "type": "step",
      "text": "Go to the **Parts** page and open the SO under **Price Parts**."
    },
    {
      "type": "step",
      "text": "On the **Parts List**, check the box beside each part that needs a quote. These show in red."
    },
    {
      "type": "step",
      "text": "On the **Quote** card at the top of the page, select the **Vendor**, select the **Contact**, and click **Email for quote on selected parts**. This only works when the vendor's record has **Accepts email orders** turned on. If it's off, call the vendor and price the parts yourself."
    },
    {
      "type": "step",
      "text": "Once the parts are priced they move to **Waiting on authorization**."
    },
    {
      "type": "step",
      "text": "Pricing parts from one vendor while you're on the phone? On the **Quote** card, pick the **Vendor** and **Contact**, then enter the **Vendor Part Number** and **Cost** for each part yourself."
    },
    {
      "type": "step",
      "text": "Buying through Marketplace instead? Click **Marketplace** on the **Quote** card, shop your cart, then click **Send Back to Fullbay**."
    },
    {
      "type": "step",
      "text": "Once the Marketplace part is on the SO, click **Remove Part** on the tech's original **Needs Quote** line so the part isn't on the SO twice."
    },
    {
      "type": "step",
      "text": "Work done by an outside vendor that bills you, like a windshield replacement, is a sublet. Click the gear on the part line, then check **Sublet** in **Part Options**. The account changes to **Cost of sublet**."
    },
    {
      "type": "step",
      "text": "Once every part is priced, the SO goes to the Service Advisor to get the customer's approval."
    },
    {
      "type": "quiz",
      "q": "Which parts need a quote?",
      "options": [
        "Parts with a green checkmark",
        "Gray parts",
        "Red parts in Needs Quote",
        "Every part on the SO"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "You checked the parts that need a quote. Where do you go next to quote them?",
      "options": [
        "Tech Home",
        "The Quote card or Marketplace",
        "The Stats tab",
        "The Vendors tab"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "What two things are entered for each part to price it?",
      "options": [
        "Quantity and tax",
        "Vendor Bill # and total",
        "Cause and correction",
        "Vendor Part # and Cost"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "What happens when you have a value in the Cost field?",
      "options": [
        "The part moves to Waiting on authorization",
        "The part is ordered",
        "The SO is invoiced",
        "The tech is notified to start"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "You quoted the wrong vendor. What do you do?",
      "options": [
        "Delete the SO",
        "Add a quote from the right vendor, then Remove Quote on the wrong one",
        "Order from both",
        "Leave it for the Service Advisor"
      ],
      "answer": 1
    },
    {
      "type": "signoff",
      "text": "You receive pricing for special order parts on 10 SOs with nothing left in **Needs Quote**. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "p9",
  "title": "Order parts",
  "video": "videos/order-parts.mp4",
  "roles": [
    "Parts"
  ],
  "order": 10,
  "level": "Basic",
  "status": "Published",
  "version": 2,
  "days": 7,
  "soCount": 10,
  "why": "Once the customer says yes, the clock is on. Every hour a part isn't ordered is an hour added to the tech's wait.",
  "before": [
    "The customer has authorized the SO, and it shows under **Order Parts** on the Parts page."
  ],
  "doneRight": "Every authorized part is ordered from the right vendor and shows **Waiting to Receive**.",
  "wrong": [
    "You can't order: the SO is still waiting on customer approval, or parts were added after it was authorized and your shop requires re-authorization. Tell the Service Advisor. Authorizing is not a Parts job.",
    "The vendor contact isn't in the email drop-down: the contact needs **Receives Email Orders** turned on in their contact profile."
  ],
  "sources": [
    {
      "title": "5 | Order and Receive Parts",
      "url": "https://help.fullbay.com/en/articles/12036687-5-order-and-receive-parts"
    },
    {
      "title": "SO Parts | Common Issues",
      "url": "https://help.fullbay.com/en/articles/12036432-service-order-parts-common-issues"
    }
  ],
  "items": [
    {
      "type": "step",
      "text": "On the **Parts** page, click the SO under **Order Parts**. The **Parts List** opens."
    },
    {
      "type": "step",
      "text": "Parts that are authorized to order show in blue and are listed in the **Order** card at the top."
    },
    {
      "type": "step",
      "text": "Click **Order** on the **Order** card. To also email the order, open the **(...)** menu, choose **Email the order to the Vendor** and pick the contact. The vendor gets a PDF of the purchase order."
    },
    {
      "type": "step",
      "text": "Ordered by phone, email or in person? Record it the same way: click **Order** on the **Order** card. Skip the email option, since the vendor already has the order."
    },
    {
      "type": "step",
      "text": "Ordering through Marketplace? Click **Order Cart** on the **Order** card, then click **Place Order** in Marketplace. The order comes back to the SO."
    },
    {
      "type": "step",
      "text": "Ordered parts turn green with the tag **Waiting to Receive**."
    },
    {
      "type": "quiz",
      "q": "Where do you find SOs ready to order?",
      "options": [
        "Price Parts",
        "Return Parts",
        "Order Parts",
        "Adjustments"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "You ordered by phone. How do you record it?",
      "options": [
        "Leave a note only",
        "Click Order on the Order card",
        "Nothing, the vendor records it",
        "Email the vendor the order again"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "You want to email the order to the vendor. Where do you find that option?",
      "options": [
        "Tech Home",
        "The Stats tab",
        "The Receive card",
        "The (...) menu in the Order card"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "You can't order because the SO is waiting on customer approval. Who do you tell?",
      "options": [
        "The Service Advisor",
        "The tech",
        "The vendor",
        "Nobody, authorize it yourself"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "How do ordered parts show on the Parts List?",
      "options": [
        "Red with Needs Quote",
        "Gray with Received",
        "Green with Waiting to Receive"
      ],
      "answer": 2
    },
    {
      "type": "signoff",
      "text": "You order the parts on 10 authorized SOs with the right vendor and the right ordering method. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "p10",
  "title": "Receive parts onto the SO",
  "video": "videos/receive-parts-onto-the-so.mp4",
  "roles": [
    "Parts"
  ],
  "order": 11,
  "level": "Basic",
  "status": "Published",
  "version": 3,
  "days": 14,
  "soCount": 5,
  "why": "A special order part that isn't received in Fullbay stops the tech from finishing the job, even when the part is sitting on the shelf. Receiving also records what the shop owes the vendor.",
  "before": [
    "The parts have arrived with a vendor bill or packing slip.",
    "The SO shows under **Receive SO Parts** on the Parts page."
  ],
  "doneRight": "Every part that arrives is received in Fullbay with the vendor's bill or packing slip number, and the tech has what they need to finish the job.",
  "wrong": [
    "The bill shows a different price, part number or quantity: fix it on the part line before you receive, press **Tab**, then receive as normal (see the Fix common SO parts mistakes module).",
    "A tech says they can't mark the job **Corrected**: check the SO for special order parts still **Waiting to Receive**. Techs are trained to ask Parts first."
  ],
  "sources": [
    {
      "title": "5 | Order and Receive Parts",
      "url": "https://help.fullbay.com/en/articles/12036687-5-order-and-receive-parts"
    },
    {
      "title": "6 | Repair",
      "url": "https://help.fullbay.com/en/articles/12036689-6-repair"
    }
  ],
  "items": [
    {
      "type": "step",
      "text": "On the **Parts** page, click the SO under **Receive SO Parts**. Parts waiting show green with **Waiting to Receive**."
    },
    {
      "type": "step",
      "text": "In the **Receive** card at the top of the **Parts List**, click **Receive** next to the parts that came in."
    },
    {
      "type": "step",
      "text": "On the right, enter the **Vendor Bill #** or packing slip, the **Quantity** received and the **Invoice Dollar Total**."
    },
    {
      "type": "step",
      "text": "Only parts from the same vendor are received together. Receive each vendor's parts separately."
    },
    {
      "type": "step",
      "text": "Click **Submit**. The parts move to **Received**."
    },
    {
      "type": "step",
      "text": "Get the parts to the tech and let them know they're in."
    },
    {
      "type": "quiz",
      "q": "What three things do you enter when you receive?",
      "options": [
        "Vendor, Contact and Cost",
        "Cause, Correction and Hours",
        "Vendor Bill #, Quantity received and Invoice Dollar Total",
        "Mileage, Unit and Tech"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "Parts came in from two vendors. How do you receive them?",
      "options": [
        "Each vendor separately",
        "All together",
        "Only the first vendor",
        "Ask the tech"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "No vendor bill came with the parts. What do you do?",
      "options": [
        "Wait for the bill before receiving",
        "Make up a bill number",
        "Enter the packing slip number",
        "Receive with a $0 total"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "A tech can't mark the job Corrected. What do you check first?",
      "options": [
        "Special order parts still Waiting to Receive",
        "The tech's clock",
        "The invoice",
        "The customer's balance"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "The bill's price is different from the quote. What do you do before receiving?",
      "options": [
        "Receive it as quoted",
        "Remove the part",
        "Fix the cost on the part line, then receive",
        "Call the customer"
      ],
      "answer": 2
    },
    {
      "type": "signoff",
      "text": "You receive the parts on 5 SOs, and every bill number and total matches the vendor's paperwork. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "p11",
  "title": "Fix common SO parts mistakes",
  "roles": [
    "Parts"
  ],
  "order": 12,
  "level": "Basic",
  "status": "Published",
  "version": 3,
  "days": 14,
  "soCount": 0,
  "why": "A part on the wrong vendor, the wrong Action Item or the wrong SO throws off the tech's job, the customer's bill and what the shop owes the vendor. Fixing it the right way keeps all three straight.",
  "before": [
    "You have finished the Price special order parts, Order parts and Receive parts onto the SO modules."
  ],
  "doneRight": "Every part sits on the right SO and Action Item with the right vendor, cost and quantity, matching what really happened in the shop.",
  "wrong": [
    "**Remove Quote** isn't showing: the part is from inventory. The button only shows on special order parts."
  ],
  "sources": [
    {
      "title": "Service Order Parts | Common Issues",
      "url": "https://help.fullbay.com/en/articles/12036432-service-order-parts-common-issues"
    }
  ],
  "items": [
    {
      "type": "step",
      "text": "Quoted or ordered from the wrong vendor: add a quote from the right vendor, then click **Remove Quote** on the wrong one. This only works on special order parts."
    },
    {
      "type": "step",
      "text": "The cost, quantity or part number is wrong before you receive: change it on the part line, press **Tab** to save, then receive as normal."
    },
    {
      "type": "step",
      "text": "Received a part to the wrong Action Item: check the box beside the part, choose **Move Selected Parts** from **Batch Actions** and click **Go**. Pick the right Action Item and click **Go** again."
    },
    {
      "type": "step",
      "text": "Received too many inventory parts: click **Not Needed** on the part line, enter the extra quantity and click **Return Part** (see the Return parts from an SO module)."
    },
    {
      "type": "step",
      "text": "Received an inventory part to the wrong SO: click **Not Needed** to send it back to inventory, then add it to the right SO."
    },
    {
      "type": "step",
      "text": "Received a special order part to the wrong SO: the vendor bill has to be deleted and the part re-added to the right SO. **You must notify the billing team for help with this step.**"
    },
    {
      "type": "step",
      "text": "A core isn't in the receiving total: before you receive, click **Add Core** under the part and enter the core's **Cost** and **Part Number**. If a core is already there, click **Edit Core** and check the **Cost**."
    },
    {
      "type": "quiz",
      "q": "You quoted the wrong vendor on a special order part. What do you do?",
      "options": [
        "Add a quote from the right vendor, then Remove Quote on the wrong one",
        "Delete the SO",
        "Click Not Needed",
        "Leave both quotes"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "The quantity is wrong and the part isn't received yet. What do you do?",
      "options": [
        "Receive it, then return the extra",
        "Change it on the part line and press Tab",
        "Ask the tech to fix it",
        "Remove the part"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "You received a part to the wrong Action Item. Which Batch Actions option fixes it?",
      "options": [
        "Receive Parts",
        "Create Quotes",
        "Order Parts",
        "Move Selected Parts"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "You received too many inventory parts. What do you click on the part line?",
      "options": [
        "Not Needed",
        "Unlink",
        "Remove Quote",
        "Edit Core"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "A core isn't in the receiving total. What do you do before receiving?",
      "options": [
        "Receive it and fix it later",
        "Click Add Core and enter the Cost and Part Number",
        "Return the part",
        "Remove the vendor"
      ],
      "answer": 1
    },
    {
      "type": "signoff",
      "text": "You walk your manager or trainer through how you'd fix each of these mistakes on a live SO. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "p12",
  "title": "Return parts from an SO",
  "roles": [
    "Parts"
  ],
  "order": 13,
  "level": "Basic",
  "status": "Published",
  "version": 2,
  "days": 14,
  "soCount": 3,
  "why": "When a tech doesn't use a part — wrong size, too many ordered, damaged, or a core going back — Parts closes the loop. A clean return keeps the SO, your inventory and the vendor credit matching what really happened.",
  "before": [
    "The part is received on the SO and the tech has told you it isn't needed."
  ],
  "doneRight": "Every unused part is back on the shelf or on its way to the vendor with a credit memo, and the SO only shows the parts the tech used.",
  "wrong": [
    "You started a return by mistake and haven't clicked **Return** yet: click the **To be returned** link on the part line, change the quantity to 0, tab out and refresh. The part goes back to **Received**.",
    "A core was checked automatically: Fullbay checks the matching core when you pick a part that has one. Uncheck it if the core isn't going back."
  ],
  "sources": [
    {
      "title": "Return Parts from a Service Order",
      "url": "https://help.fullbay.com/en/articles/12036388-return-parts-from-a-service-order"
    }
  ],
  "items": [
    {
      "type": "step",
      "text": "Inventory part back to inventory: on the SO's **Parts List**, click **Not Needed** on the part line. Enter the quantity not needed, click **Not Needed**, then **OK**."
    },
    {
      "type": "step",
      "text": "Go to **Return Parts** on the Parts page and click the part. Don't click the blue SO link; it opens the SO, not the return form."
    },
    {
      "type": "step",
      "text": "Check the return form, add any notes and click **Return**. Uncheck any other parts on the list you aren't returning now."
    },
    {
      "type": "step",
      "text": "Special order part back to the vendor: click **Not Needed**, enter the quantity and click **Return Part**. Then open the part under **Return Parts**."
    },
    {
      "type": "step",
      "text": "Enter the **Credit Memo #**, **Original Purchase Invoice #**, **Tracking #**, **Pickup Slip #**, **Reason for Return** and **Vendor Rep** (required), plus any note for the credit memo."
    },
    {
      "type": "step",
      "text": "Click **Return**. Fullbay creates a credit memo against the original order."
    },
    {
      "type": "step",
      "text": "Keeping a special order part on the shelf instead: click **Not Needed**, enter the quantity, check **Move to Inventory**, pick or enter the **Shop Part #** and click **Move to Inventory**. It becomes a regular stock part."
    },
    {
      "type": "quiz",
      "q": "What do you click on the part line to start a return?",
      "options": [
        "Remove Part",
        "Unlink",
        "Not Needed",
        "Receive"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "In Return Parts, what do you click to open the return form?",
      "options": [
        "The part",
        "The blue SO link",
        "The vendor name",
        "Batch Actions"
      ],
      "answer": 0
    },
    {
      "type": "quiz",
      "q": "Which field is required on a vendor return?",
      "options": [
        "Tracking #",
        "Pickup Slip #",
        "Vendor Rep",
        "Note"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "What does Fullbay create when you return a special order part to the vendor?",
      "options": [
        "A new SO",
        "A credit memo against the original order",
        "An invoice to the customer",
        "A cycle count"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "You started a return by mistake and haven't clicked Return. How do you cancel it?",
      "options": [
        "Delete the SO",
        "Click To be returned, change the quantity to 0, tab out and refresh",
        "Call the vendor",
        "You can't cancel it"
      ],
      "answer": 1
    },
    {
      "type": "signoff",
      "text": "You complete returns on 3 SOs — at least one to inventory and one to a vendor. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
},
{
  "id": "p13",
  "title": "Parts readiness",
  "video": "videos/parts-readiness.mp4",
  "roles": [
    "Parts"
  ],
  "order": 14,
  "level": "Basic",
  "status": "Published",
  "version": 2,
  "days": 14,
  "soCount": 5,
  "why": "RPH divides revenue by all clocked hours — not just billable ones. Every hour a tech is on the clock but not generating revenue — driving, waiting on parts, redoing work, sitting idle — pulls their RPH down. Waiting on parts or making a second trip is clocked time with zero revenue.",
  "before": [
    "You have finished the How an SO moves and where Parts fits, Read the tech's part request, Parts page alerts and tabs, Price special order parts, Order parts and Receive parts onto the SO modules."
  ],
  "doneRight": "Parts confirmed available and staged before the tech rolls. Every part used is on the invoice.",
  "wrong": [
    "A tech is waiting on a part: find out why it wasn't ready (not ordered, not received in Fullbay, or a vendor delay) and fix that cause for the next job.",
    "A tech had to make a second trip for a part: tell your Service Manager so the next job is staged right."
  ],
  "items": [
    {
      "type": "step",
      "text": "RPH is a technician's revenue divided by their clocked hours. Every hour a tech waits on a part is on the clock and earns nothing."
    },
    {
      "type": "step",
      "text": "Confirm availability before dispatch and stage parts so the tech keeps turning wrenches."
    },
    {
      "type": "step",
      "text": "Before a tech rolls on a job, check the SO's **Parts List**: every part is in stock, received, or ordered with a time it will arrive. For an ordered part, check with the vendor for the arrival time and leave a note on the SO. If a part won't be there in time, tell the Service Advisor in an SO note before the tech is dispatched."
    },
    {
      "type": "step",
      "text": "Keep your inventory stocked so common parts are on hand when the tech needs them. Re-order weekly. Cycle count high-moving parts monthly and all other parts quarterly."
    },
    {
      "type": "step",
      "text": "One visit, all the work. Every extra approved job on a unit already in front of you adds revenue with no added drive time. When an inspection finds more work and the customer approves it, price and order those parts fast so the tech can finish on the same visit."
    },
    {
      "type": "step",
      "text": "Make sure every part the tech used is on the SO. A part that isn't on the SO never reaches the invoice."
    },
    {
      "type": "quiz",
      "q": "What is RPH?",
      "options": [
        "Revenue per hour of drive time",
        "A technician's revenue divided by their clocked hours",
        "Parts revenue per SO",
        "Hours billed per day"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "A tech waits 30 minutes on a part. What does that time earn?",
      "options": [
        "The labor rate",
        "The parts markup",
        "Zero revenue, and it still counts as clocked time",
        "Nothing, because the clock stops"
      ],
      "answer": 2
    },
    {
      "type": "quiz",
      "q": "When do you confirm parts are available and staged?",
      "options": [
        "After the repair",
        "At invoicing",
        "When the customer calls",
        "Before the tech is dispatched"
      ],
      "answer": 3
    },
    {
      "type": "quiz",
      "q": "How often do you re-order inventory?",
      "options": [
        "Daily",
        "Weekly",
        "Monthly",
        "Quarterly"
      ],
      "answer": 1
    },
    {
      "type": "quiz",
      "q": "How often do you cycle count high-moving parts?",
      "options": [
        "Weekly",
        "Quarterly",
        "Monthly",
        "Once a year"
      ],
      "answer": 2
    },
    {
      "type": "signoff",
      "text": "You confirm and stage the parts before dispatch on 5 SOs, with no tech waiting on parts. Your manager or trainer signs off and coaches you on anything that needs work."
    }
  ]
}
);
