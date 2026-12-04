# Complete the SO: Complaint, Cause, Correction

Track: all-employees · Roles: Tech, Service Advisor, Parts, Service Manager, Operations Director · Level: Basic · Version 3 · 1 days to complete

Video (Complaint and Cause): `videos/complete-the-so-part-1-complaint-and-cause.mp4`
Video (Correction): `videos/complete-the-so-part-2-correction.mp4`

## Why it matters

The SO is the shop's legal and financial record of the job. The customer reads the 3 Cs on the invoice to decide whether to pay it, a warranty claim lives or dies on them, and the next tech who touches the unit reads them to know what was already done. No clear Complaint: the tech chases the wrong problem. No Cause: the customer sees parts and hours with no reason and payment slows down. No Correction: nobody can prove the work was done. Three short, specific lines per Action Item protect the revenue, the customer relationship and the tech.

## Before you start

- You can log in to Fullbay and open a Service Order.
- You know your role's part of the SO workflow (Create → Diagnose → Price Parts → Authorize → Order Parts → Repair → Invoice).
- One complaint = one Action Item. If the customer reports three problems, the SO gets three Action Items, each with its own 3 Cs.

## Steps

1. **Complaint**: what the customer or driver is reporting, in their words, about the symptom, not the fix. It goes in the **Complaint** section of the new SO. The Service Advisor writes it when the SO is created; the tech verifies it. Weak: "Check truck." Strong: "Driver reports air pressure drops overnight; unit won't build air above 90 psi at idle."
2. **Cause**: why it is happening, and the test or inspection that proved it. No guess-and-replace. The tech types it in the **Cause** field at Diagnose, plus **Cause Type** if it has a red asterisk. Weak: "Bad part." Strong: "Performed leak-down test. Found air leak at primary tank drain valve; valve cracked at threads."
3. **Correction**: what will be done, then what was done and how it was verified. The tech writes the plan in **Recommended Service** at Diagnose (what the customer approves), then what was really done in **Actual Service** at Repair. Weak: "Fixed." Strong: "Replaced primary tank drain valve. Built air to 120 psi, 15-minute leak-down test, no leaks."
4. The 3 Cs go in their fields, never in the Action Item **Notes** icon. Notes are shop-only and never print on the estimate or invoice. Add proof with the **Photos** icon; check **For Customer** on a photo to show it in the Customer Portal.
5. Write so a customer who has never seen the truck understands it. Spell out abbreviations the first time. PM and Global Service Action Items skip Diagnose by default, but still get an **Actual Service** entry: what was performed and any findings.
6. Click the **wrench** icon (**Clean up text with AI**) on the field to clean up your wording, then read it again. It must still say what you found, what you did and how you verified it.
7. Service Advisor: click the **+** icon at the top of the screen and select **Service Order**. Fill in **Who is the customer?**, **Who is Requesting Service?** and **Which unit needs service?**, then the unit's **Mileage**.
8. Service Advisor: click the **Complaint** section. Type each complaint in the customer's words. Each one becomes its own Action Item. You can also pick from the **Add Access/Return Item**, **Unit PM**, **Pending Repair** or **Global Service** drop-down.
9. Service Advisor: for each complaint, select a **Component & System**, assign the **SOAI Technician**, and enter **Invoiced Hours** and the **Labor Rate**.
10. Service Advisor: check **Pre-authorized** only if the customer has already approved that work. Use **Skip-diagnosis** only for standard work that needs no diagnosis (Global Services and PMs default to it). Click **Create** or **Create & Capture Signature**.
11. Service Advisor: customer calls with a new problem mid-job? Add it as a new complaint on the same SO. It lands as its own Action Item below the last complaint. Never bury it in an existing one.
12. Tech, Diagnose: on **Tech Home**, under **Diagnose**, click the SO, then click the Action Item. It turns green when it is tracking your time. Read the Complaint and confirm it. If it's wrong or vague, tell the Service Advisor before you diagnose.
13. Tech, Diagnose: type what you found, and the test that proved it, in the **Cause** field. If **Cause Type** has a red asterisk, pick one from the drop-down. If you see a **Procedures** button, complete the procedures. Anything in orange is incomplete.
14. Tech, Diagnose: choose the **Component** and **System**, then type the planned fix in **Recommended Service**. Add the parts the repair needs, then click **Mark Action Item # As Diagnosed**.
15. Tech, Diagnose: found something else during inspection? It gets its own Action Item. An inspection procedure marked **Defective** creates one automatically. Never add unrelated work to the original complaint.
16. Tech, Repair: once the work is authorized and parts are in, the SO shows on **Tech Home** under **Repair**. Click the SO, then the Action Item, so it tracks your time.
17. Tech, Repair: type what you actually did, and how you verified it, in **Actual Service**. **Copy Recommendation** copies your Recommended Service. Use it only if that is exactly what you did, then add the verification. Enter **Mileage** if the field is required.
18. Tech, Repair: check that every part you used is on this Action Item, then click **Mark Action Item # as Corrected**. When every Action Item is corrected (and reviewed, if your shop uses the Review step), the SO shows as **Ready To Invoice** under **Recent Completed Services** on the Service home page.
19. Service Manager: open each SO in **Ready To Invoice** and read every Action Item's Complaint → Cause → Actual Service as if you were the customer. Anything vague goes back to the tech: use the **Service Status** drop-down on the Action Item header to roll it back (needs the permission), and tell the tech what to fix.
20. Parts and Parts Runners: attach parts to the Action Item they belong to, never a different line. A part on the wrong line makes that line's Cause and Correction look wrong on the invoice.
21. Biller: preview the invoice before **Create Invoice**. If any line is missing a Cause or Actual Service, or reads as "fixed," send it back to the Service Manager. Don't invoice an incomplete story.

## Done right looks like

Every Action Item has a Complaint, a Cause, a Recommended Service and an Actual Service before it is marked Corrected. One complaint per Action Item; extra findings are their own Action Items. The Cause names a test or inspection; the Correction names the fix and how it was verified. A customer can read the invoice and understand what was wrong, why, and what was done, with no phone call.

## If something goes wrong

- Complaint is vague ("check truck"): the tech asks the Service Advisor to call the customer or driver and rewrite it before diagnosing.
- Tech finds a different problem than the complaint: write what you found in the Cause; add a new Action Item for any extra work. The Service Advisor gets approval before it's done.
- Customer declines the repair: the Service Advisor moves it to **Pending Repairs** so it isn't lost. Don't delete it.
- Action Item already marked Corrected with no Correction: the Service Manager rolls it back with the **Service Status** drop-down on the Action Item header (needs the permission) so the tech can fix **Actual Service** before invoicing.
- Parts landed on the wrong Action Item: Parts moves them to the right line before the invoice is created.

## Quiz (answer marked ✔, internal only)

1. A customer reports three separate problems. How many Action Items should the SO have?
   - One, with all three listed
   - ✔ Three, one per complaint
   - Two, grouped by system
   - Whatever the tech decides
2. Which is the best Complaint?
   - "Replace brake pads"
   - "Check truck"
   - ✔ "Driver reports brakes squeal when stopping"
3. What must a strong Cause include?
   - ✔ The test or inspection that proved the problem
   - The part number ordered
   - The customer's PO number
   - The tech's estimated hours
4. During inspection you find a cracked air line unrelated to the complaint. What do you do?
   - Fix it under the original Action Item
   - Ignore it, it wasn't requested
   - ✔ Write it up as its own Action Item for approval
5. Where does the tech write what was actually done to fix the unit?
   - The Action Item Notes icon
   - ✔ The Actual Service field, before clicking Mark Action Item # as Corrected
   - The Recommended Service field, after the invoice is sent
   - The Complaint section

SO numbers to enter: 3

## Sign-off

You complete or review the 3 Cs your role's way on 3 SOs with no help: a clear Complaint, Cause and Actual Service on every Action Item you touched (Techs and Service Advisors), parts on the right lines (Parts), or every Action Item checked before it goes to invoice (Service Managers, Billers and Operations Directors).

## Sources

- [1 | Create a new Service Order](https://help.fullbay.com/en/articles/12061994-1-create-a-new-service-order)
- [2 | Diagnose and Add Parts](https://help.fullbay.com/en/articles/12036616-2-diagnose-and-add-parts)
- [6 | Repair](https://help.fullbay.com/en/articles/12036689-6-repair)
- [Pending Repairs](https://help.fullbay.com/en/articles/12036252-pending-repairs)
