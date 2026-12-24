// The public guide and llms-full use the same examples. Keep the choices in
// the language of the disputed calculation, independent of any one client.
export interface TestimonyGroup {
  id: string;
  label: string;
  topics: {
    service: string;
    label: string;
    question: string;
    evidence: string;
  }[];
}

export const testimonyGroups: TestimonyGroup[] = [
  {
    id: "injury-and-death",
    label: "Injury and death",
    topics: [
      {
        service: "personal-injury-economic-damages",
        label: "Personal injury damages",
        question: "Which losses belong in the same schedule?",
        evidence: "Line up payroll, care costs and unpaid work by date. Check whether a paid aide and a household services estimate cover the same tasks.",
      },
      {
        service: "lost-earnings-and-earning-capacity",
        label: "Lost earnings and earning capacity",
        question: "What could the person earn after returning to work?",
        evidence: "Compare pay records before and after the injury. If the return to work is uncertain, use the work options identified in the vocational assessment to show separate outcomes.",
      },
      {
        service: "household-services-valuation",
        label: "Household services",
        question: "What would it cost to replace unpaid work?",
        evidence: "List the tasks, time spent and help still needed. Match each task to a local replacement rate and check the result against invoices where available.",
      },
      {
        service: "life-care-plan-cost-projection",
        label: "Future care costs",
        question: "What is the present value of the care plan?",
        evidence: "Start with the care team's recommendations and the plan's prices, frequency and replacement intervals. Show how changing the timing affects the total.",
      },
      {
        service: "wrongful-death-economic-loss",
        label: "Wrongful death",
        question: "What support did the household lose?",
        evidence: "Use earnings, benefits and household spending records to distinguish family support from personal spending. Show lost household work separately.",
      },
    ],
  },
  {
    id: "work-and-family",
    label: "Work and family",
    topics: [
      {
        service: "employment-and-wage-loss-damages",
        label: "Employment and wage loss",
        question: "How did a job change affect pay and benefits?",
        evidence: "Compare time records, overtime history and benefit plans at both jobs. Separate past shortfalls from future estimates and identify when replacement earnings began.",
      },
      {
        service: "divorce-and-marital-financial-analysis",
        label: "Divorce and self-employment income",
        question: "What income does a business owner receive?",
        evidence: "Reconcile tax returns with owner draws, payroll and business expenses. Check whether a payment appears in more than one place.",
      },
    ],
  },
  {
    id: "business-and-ip",
    label: "Business and intellectual property",
    topics: [
      {
        service: "lost-profits-and-commercial-damages",
        label: "Lost profits and commercial damages",
        question: "What profit would the business have earned?",
        evidence: "Use orders, sales history and cost records to estimate lost revenue and subtract expenses the business avoided. Identify the period the loss covers.",
      },
      {
        service: "business-valuation",
        label: "Business valuation",
        question: "What was the ownership interest worth on a particular date?",
        evidence: "Identify the interest and valuation date. Compare financial statements, ownership agreements and forecasts available at that time.",
      },
      {
        service: "intellectual-property-damages",
        label: "Intellectual property damages",
        question: "How much of the product's value comes from the disputed feature?",
        evidence: "Compare product sales, margins and license terms. Identify which differences between the licensed rights and the rights at issue affect the comparison.",
      },
      {
        service: "transfer-pricing-expert-witness",
        label: "Transfer pricing",
        question: "How does the price between related companies compare with an independent sale?",
        evidence: "Match intercompany agreements to invoices and actual transactions. Examine what each company did and which independent transactions offer a useful comparison.",
      },
    ],
  },
  {
    id: "tracing-and-rebuttal",
    label: "Tracing and rebuttal",
    topics: [
      {
        service: "fraud-and-asset-tracing",
        label: "Forensic accounting and tracing",
        question: "Where did the funds go?",
        evidence: "Reconcile bank statements, payment records and ledger entries. Trace transfers between accounts before treating a withdrawal as a loss.",
      },
      {
        service: "expert-rebuttal-and-report-review",
        label: "Expert rebuttal and report review",
        question: "Why do two reports reach different figures?",
        evidence: "Align the valuation dates and source records. Recalculate one disputed input at a time, such as overtime hours or the discount rate, to show its effect.",
      },
    ],
  },
];
