import type { LocationPage } from "./types";

export const otherPages: LocationPage[] = [
  {
    state: "washington", slug: "kennewick",
    opening: "Kennewick's wage structure owes much to the Hanford cleanup, a federal project done largely by contractors, and to orchards and vineyards outside town. An engineer on the cleanup and a fruit packer may live on the same street, so the area average describes neither.",
    laborHeading: "Hanford contractors and irrigated farms",
    labor: [
      "Remediation services in Benton County are more than thirty times the national share, and tree fruit growing is higher still. Food processing, wineries and industrial construction follow. Farming, science, engineering and construction are the four overrepresented occupation groups.",
      "For a Hanford cleanup worker, seniority and pension service may carry over from one contractor to the next, or may not, and that depends on plan documents. An expected completion date for a facility is a better limit on a job than an ordinary retirement age if transfer was unlikely.",
      "Orchard and packing work is seasonal. Weekly hours over a full year, including time with other growers, show annual earnings; a harvest week does not.",
    ],
    groups: ["farming, fishing, and forestry", "life, physical, and social science", "architecture and engineering", "construction and extraction"],
    courtsHeading: "One superior court bench for two counties",
    courts: [
      "Under Washington law, Benton and Franklin counties share their superior court judges. Kennewick is in Benton County and Pasco, across the river, is in Franklin, so the same judges may sit in either county's cases.",
      "The Eastern District of Washington has a courthouse at 825 Jadwin Avenue in Richland, a neighbor of Kennewick, in addition to Spokane and Yakima.",
    ],
    faqs: [
      { question: "Are occupational disease claims at Hanford treated differently?", answer: "State workers' compensation law has a section that defines exposed workers at radiological hazardous waste facilities. How it applies is for counsel. The economist needs to know which benefits are being paid so that they are not counted twice." },
      { question: "What evidence supports a contractor's future at the site?", answer: "Transfer history, seniority lists, the contract term and the published cleanup schedule. A general statement that work will last for decades does not establish one person's job." },
      { question: "How is a vineyard's crop loss measured?", answer: "Lost tons at the contract or market price, less harvest and hauling cost avoided. Vines that must be replaced add a multi-year loss until they bear again." },
    ],
    links: [
      { title: "Washington state page", href: "/locations/washington", description: "State rules for Benton and Franklin counties" },
      { title: "Eastern District of Washington", href: "/jurisdictions/federal/eastern-district-of-washington", description: "Holds court in nearby Richland" },
      { title: "Workers compensation", href: "/case-types/workers-compensation", description: "For cleanup and packing plant injuries" },
      { title: "Worklife expectancy", href: "/methods/worklife-expectancy", description: "For work tied to a cleanup end date" },
    ],
    refs: ["HANFORD_CLEANUP", "QCEW_53005", "BLS_OES", "RCW_2_08_064", "RCW_51_32_187", "WAED_RICHLAND"],
  },
  {
    state: "illinois", slug: "rock-island",
    opening: "Rock Island shares a labor market with Iowa. The federal arsenal is in Illinois, many machinery and metal jobs are on both banks of the Mississippi, and workers cross the river daily, so state tax, workers' compensation and forum can each point to a different state.",
    laborHeading: "Arsenal civilians and machinery makers",
    labor: [
      "Rock Island Arsenal is almost entirely a civilian workplace: its profile reports more than five thousand civilians and only several hundred active-duty members. Government manufacturing of metal products is rare in the United States, and Rock Island County is one of the few places where it is a visible part of payroll.",
      "Private machinery manufacturing is about eight times the national share, with food plants, durable goods wholesaling and trucking also high. Production and engineering are the most concentrated occupations across the Quad Cities.",
      "Layoff and recall are ordinary in machinery plants. A union seniority list and recall record show whether a person would have been working in a slow year, and the projection should not assume full employment through a downturn that in fact occurred.",
    ],
    groups: ["production", "architecture and engineering", "installation, maintenance, and repair", "construction and extraction"],
    courtsHeading: "The river divides the courts",
    courts: [
      "The Circuit Court of Rock Island County hears state cases on the Illinois side. Davenport and Bettendorf are in Iowa and have a separate state court system.",
      "Federal court follows the same line. Rock Island is a place of holding court in the Central District of Illinois, and the district lists a clerk's office for it at 1701 4th Avenue in Rock Island. Davenport is in the Southern District of Iowa. The hearing notice controls where a judge will sit.",
    ],
    faqs: [
      { question: "How are taxes figured for someone who lives in Iowa and works in Illinois?", answer: "Residence, work location and any agreement between the states all matter. Use the filed state returns and not an assumed rate, and first confirm that the forum allows an after-tax analysis." },
      { question: "Does a layoff before the injury defeat a wage claim?", answer: "Not by itself. Recall rights and the timing of recall for workers with similar seniority show what the person would have earned." },
      { question: "Should a machinery dealer's loss follow farm income?", answer: "It should be tested. If past sales moved with commodity prices or an equipment cycle, a straight growth rate will not describe the lost sales." },
    ],
    links: [
      { title: "Illinois state page", href: "/locations/illinois", description: "For the Illinois half of the Quad Cities" },
      { title: "Central District of Illinois", href: "/jurisdictions/federal/central-district-of-illinois", description: "Lists Rock Island as a court location" },
      { title: "Franchise and dealership termination", href: "/case-types/franchise-and-dealership-termination", description: "For equipment dealers and distributors" },
      { title: "Product liability", href: "/case-types/product-liability", description: "For machinery made or used in the area" },
      { title: "Mitigation and offsets", href: "/methods/mitigation-and-offsets", description: "For layoff, recall and replacement work" },
    ],
    refs: ["MOS_ROCK_ISLAND", "QCEW_17161", "BLS_OES", "COURT_ILLINOIS", "USC_28_93", "ILCD_ROCK_ISLAND", "CENSUS_CBSA_2023"],
  },
  {
    state: "north-carolina", slug: "greenville",
    opening: "In Greenville, North Carolina, one academic medical center and one public university account for a large part of professional employment. A nurse, resident physician or researcher who can no longer work there may have to leave eastern North Carolina to find an equal position.",
    laborHeading: "An academic hospital and a state university",
    labor: [
      "Hospital jobs counted under local government in Pitt County are more than twenty times the national share, and state university jobs more than six. Healthcare practitioners make up about twice the national proportion of area jobs, with science and teaching also high. Chemical manufacturing, a category that includes medicines, is the main private exception.",
      "ECU Health calls its Greenville hospital the flagship of a system that also has community hospitals in smaller towns. An injured nurse might move from the bedside to one of those hospitals or to case management. The question is the pay and benefit difference, not only whether a job exists.",
      "Physicians in training present the widest range. Resident pay is known, but a specialist's income depends on completing the program, passing boards and choosing where to practice. A report can show each step with its own assumption.",
    ],
    groups: ["healthcare practitioners and technical", "life, physical, and social science", "educational instruction and library", "food preparation and serving"],
    courtsHeading: "Pitt County Courthouse and a federal clerk in town",
    courts: [
      "The Superior Court in Pitt County handles the larger civil cases; the state courts' site draws the line between superior and district court by the amount in controversy. The Pitt County Courthouse is at 100 West Third Street, and there is an additional site in Farmville.",
      "The Eastern District of North Carolina holds court in Greenville among six cities. Its notice says pleadings may be filed with the clerk in Raleigh, Greenville, New Bern or Wilmington regardless of division.",
    ],
    faqs: [
      { question: "How is a resident physician's future income supported?", answer: "With program standing, board results, fellowship plans and offers made to graduates of the same program. National specialty surveys are a check on that evidence, not a substitute for it." },
      { question: "Is grant-funded research employment permanent?", answer: "Often it is renewed one award at a time. The record of renewals and the source of salary show how far a projection can go." },
      { question: "Which Greenville do national data describe?", answer: "Be careful: South Carolina also has a Greenville with a larger wage area. The correct area for Pitt County is Greenville, NC." },
    ],
    links: [
      { title: "North Carolina state page", href: "/locations/north-carolina", description: "State rules for Pitt County" },
      { title: "Eastern District of North Carolina", href: "/jurisdictions/federal/eastern-district-of-north-carolina", description: "Accepts filings at its Greenville office" },
      { title: "Medical malpractice", href: "/case-types/medical-malpractice", description: "Because specialty care in the region centers on Greenville" },
      { title: "Wage growth and earnings projection", href: "/methods/wage-growth-and-earnings-projection", description: "For clinicians early in a career" },
    ],
    refs: ["QCEW_37147", "BLS_OES", "ECU_HEALTH", "NC_SUPERIOR", "NC_PITT", "NCED_HOME"],
  },
  {
    state: "north-carolina", slug: "hickory",
    opening: "Hickory still makes furniture, and pay on a furniture floor is often by the piece. An upholsterer's hourly figure is a result, not a rate: it falls when frames change or work is short, and a hand or shoulder injury can cut output without ending the job.",
    laborHeading: "Upholstery, textiles, paper and cable",
    labor: [
      "Household furniture manufacturing in Catawba County is more than fifty times the national share of jobs. Textile mills, electrical equipment, paper and plastics are between about seven and fifteen times. Production is the area's leading occupation group by a wide margin.",
      "A partial loss is common in this setting. The worker returns, but at fewer pieces a day. Production tickets before and after give a direct measure, provided that style changes and short weeks are accounted for.",
      "For the factory owner, value rests on dealer relationships, skilled sewers and upholsterers who are hard to replace, and machinery that may be worth little apart from the business. A valuation should say how far earnings depend on any of them.",
    ],
    groups: ["production", "transportation and material moving", "installation, maintenance, and repair"],
    courtsHeading: "A city in three counties",
    courts: [
      "Most of Hickory is in Catawba County, but the city also extends into Burke and Caldwell. The county of the event or the defendant should be confirmed before the superior court is named.",
      "All three counties are in the Western District of North Carolina. The statute lists Statesville, Charlotte, Asheville, Shelby and Bryson City as its places of holding court, not Hickory.",
    ],
    faqs: [
      { question: "How is piece-rate pay projected?", answer: "From output per hour multiplied by the rate, over enough weeks to include slow orders. Guaranteed minimum pay and overtime premiums should be shown on separate lines." },
      { question: "Can import competition limit an earnings claim?", answer: "It may bear on how long a job would have lasted. The evidence should be about the employer: orders, closures and layoffs, not a general view of the industry." },
      { question: "What is a copied furniture design worth?", answer: "The starting points are lost sales, price cuts and the infringer's sales of the style. Showing that buyers would have bought the original is usually the hard step." },
    ],
    links: [
      { title: "North Carolina state page", href: "/locations/north-carolina", description: "State rules for Catawba, Burke and Caldwell" },
      { title: "Western District of North Carolina", href: "/jurisdictions/federal/western-district-of-north-carolina", description: "The federal district for all three counties" },
      { title: "Workers compensation", href: "/case-types/workers-compensation", description: "For partial loss in piece-rate jobs" },
      { title: "Intellectual property infringement", href: "/case-types/intellectual-property-infringement", description: "For copied furniture and textile designs" },
      { title: "Business valuation", href: "/services/business-valuation", description: "For family-owned manufacturers" },
    ],
    refs: ["QCEW_37035", "BLS_OES", "NC_SUPERIOR", "USC_28_113", "CENSUS_CBSA_2023"],
  },
];
