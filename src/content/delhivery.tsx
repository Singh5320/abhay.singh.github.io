import section05Photo from '../assets/article-delhivery-05.jpg'
import section01Photo from '../assets/article-delhivery-01.jpg'
import section06Photo from '../assets/article-delhivery-06.jpg'
import section03Photo from '../assets/article-delhivery-03.jpg'
import { ArticlePhoto } from '../components/ui/ArticlePhoto'
import cover from '../assets/writing-delhivery.jpg'
import type { WritingPost } from '../config/writing'

export const delhivery = {
  title: "Delhivery: Sometimes Your Strongest Product Feature Is Lower Operating Cost.",
  slug: 'delhivery-lower-operating-cost',
  date: '2026-11-27',
  category: 'Business & Economics',
  tags: ['Unit Economics', 'Logistics', 'Operational Efficiency', 'Cost Optimisation'],
  subtitle: "An independent product strategy analysis | Logistics, Operational Efficiency & Unit Economics",
  excerpt: 'How fewer failed delivery attempts could improve customer experience and lower the cost of fulfilment.',
  readingTime: '7 min read',
  cover: { src: cover, alt: 'Cardboard parcels loaded into a delivery van at a warehouse', caption: 'Photo by Wojciech Kotlicki on Pexels.', sourceUrl: 'https://www.pexels.com/photo/boxes-in-delivery-truck-in-warehouse-21838827/' },
  body: (
    <>
      <p><strong>{"Original content created:"}</strong>{" November 28, 2026"}</p>
      <h2>{"The most expensive delivery is sometimes the one that almost succeeded."}</h2>
      <p>{"A delivery executive reaches an apartment building at 3:15 PM."}</p>
      <p>{"The customer is at work."}</p>
      <p>{"The executive calls twice, waits, and marks the shipment as undelivered."}</p>
      <p>{"The parcel returns to the local delivery centre, gets sorted again, and is assigned to another route the following day."}</p>
      <p>{"The customer eventually receives the package."}</p>
      <p>{"From the customer's perspective, the order arrived one day late."}</p>
      <p>{"From the logistics company's perspective, one shipment consumed two delivery attempts, additional handling, vehicle capacity, and working time."}</p>
      <p>{"Now imagine this happening across thousands of shipments."}</p>
      <p>{"The cost isn't just the second trip. It's the delivery capacity that could have been used elsewhere."}</p>
      <p><strong>{"What if a logistics company's next growth opportunity came from reducing avoidable delivery failures rather than adding another customer-facing feature?"}</strong></p>
      <h2>{"01. Why Delhivery is an interesting business to study"}</h2>
      <ArticlePhoto
        src={section01Photo} width={1100} height={733}
        alt="A fleet of white delivery vans"
        caption="Small gains can add up across a delivery network."
        source="https://www.pexels.com/photo/fleet-of-white-vans-parked-in-a-row-outdoors-31573459/"
      />
      <p>{"Delhivery operates one of India's major logistics networks, providing express parcel delivery, part-truckload freight, supply chain services, and other logistics solutions."}</p>
      <p>{"Unlike a purely digital product, every shipment creates physical work. Packages must be collected, transported, sorted, dispatched, and delivered. Some must also be returned."}</p>
      <p>{"The network carries substantial fixed and semi-fixed costs, including facilities, transportation capacity, technology, and workforce infrastructure."}</p>
      <p>{"This creates operating leverage: when shipment volume grows faster than the cost of processing it, unit economics can improve."}</p>
      <p>{"But unnecessary handling, inefficient routes, and repeated delivery attempts can weaken those gains."}</p>
      <h3>{"What the financial results reveal"}</h3>
      <p>{"Delhivery's FY2026 results provide useful context:"}</p>
      <ul>
        <li><strong>{"1.054 billion express parcel shipments"}</strong>{", compared with 752 million in FY2025."}</li>
        <li><strong>{"₹6,685 crore in express parcel revenue"}</strong>{", compared with ₹5,318 crore in FY2025."}</li>
        <li><strong>{"₹10,486 crore in consolidated revenue from services."}</strong></li>
        <li><strong>{"₹89 crore in free cash flow."}</strong></li>
      </ul>
      <p>{"The company also highlighted service quality, structural cost advantages, and operating leverage as contributors to its performance."}</p>
      <p>{"These figures demonstrate the importance of operational efficiency at scale. They do not reveal Delhivery's exact failed-delivery costs or establish the potential savings from a particular intervention."}</p>
      <p>{"Those questions require internal operational data."}</p>
      <h2>{"02. A successful delivery can still be inefficient"}</h2>
      <p>{"Consider two shipments."}</p>
      <p>{"Shipment A reaches its destination on the first attempt."}</p>
      <p>{"Shipment B requires two attempts because the customer was unavailable during the first visit."}</p>
      <p>{"Both eventually count as delivered, but Shipment B consumes more resources."}</p>
      <p>{"This distinction matters because final delivery rates alone cannot reveal the full cost of fulfilment."}</p>
      <p>{"Three operational problems deserve investigation:"}</p>
      <p><strong>{"Failed first attempts."}</strong>{" Customer unavailability, incomplete addresses, access restrictions, and inaccurate delivery estimates can lead to unsuccessful visits."}</p>
      <p><strong>{"Inefficient route sequencing."}</strong>{" The shortest route may not be the most economical once traffic, delivery commitments, vehicle capacity, and customer availability are considered."}</p>
      <p><strong>{"Unpredictable delivery windows."}</strong>{" Broad or unreliable arrival estimates make it harder for customers to coordinate their availability."}</p>
      <p>{"These problems are connected, but they don't necessarily share the same solution."}</p>
      <p>{"For example, better routing won't fix an incorrect address. Similarly, more precise delivery estimates won't help if the underlying dispatch schedule is unreliable."}</p>
      <p>{"The first responsibility of a product team is to distinguish the causes before deciding what to build."}</p>
      <h2>{"03. Finding the root cause before building a solution"}</h2>
      <ArticlePhoto
        src={section03Photo} width={1100} height={1650}
        alt="A courier carries a cardboard parcel to a doorstep"
        caption="A failed doorstep handoff can turn one order into several delivery attempts."
        source="https://www.pexels.com/photo/delivery-woman-carrying-a-box-6170470/"
      />
      <p>{"I would begin with shipment-level operational data."}</p>
      <p>{"The analysis would examine attempt timestamps, failure reasons, route sequences, address quality, customer communication, driver workload, and eventual delivery outcomes."}</p>
      <p>{"I would then segment failures by geography, building type, time of day, route density, and service category."}</p>
      <p>{"The objective would be to answer three questions:"}</p>
      <ol>
        <li>{"Which failure reasons account for the greatest avoidable cost?"}</li>
        <li>{"Which customer or operational signals can predict those failures early enough to intervene?"}</li>
        <li>{"Which interventions are feasible without damaging delivery commitments or workforce productivity?"}</li>
      </ol>
      <p>{"Suppose the data shows that apartment deliveries during working hours account for a disproportionate share of failed attempts."}</p>
      <p>{"That would support testing availability-aware delivery windows."}</p>
      <p>{"If incomplete addresses dominate, address verification should take priority instead."}</p>
      <p><strong>{"The correct intervention depends on the cause of the failure, not simply its frequency."}</strong></p>
      <h2>{"04. The proposed product: Delivery Efficiency Engine"}</h2>
      <p>{"I would explore three connected capabilities."}</p>
      <p>{"This is an independent product concept, not a claim that Delhivery lacks similar systems."}</p>
      <h3>{"Dynamic route sequencing"}</h3>
      <p>{"A routing system could incorporate customer-availability information alongside geography, traffic, vehicle capacity, and delivery commitments."}</p>
      <p>{"For example, a customer available only after 5 PM could be scheduled later when operationally feasible."}</p>
      <p>{"The objective would be to minimise expected delivery cost while maintaining service quality, rather than simply minimising kilometres."}</p>
      <h3>{"Predictive failed-attempt alerts"}</h3>
      <p>{"Historical delivery outcomes, incomplete addresses, access restrictions, and unsuccessful contact attempts could help identify shipments at elevated risk of failure."}</p>
      <p>{"The system could then trigger a relevant action before dispatch, such as requesting missing address details or confirming availability."}</p>
      <p>{"Risk scores should guide assistance, not justify denying or systematically delaying service."}</p>
      <h3>{"Proactive delivery-window communication"}</h3>
      <p>{"Customers could receive realistic arrival estimates and, where useful, communicate availability."}</p>
      <p>{"Rather than requesting confirmations from everyone, the system would focus on situations where the information could materially improve delivery planning."}</p>
      <p>{"These three capabilities form a possible longer-term product direction."}</p>
      <p>{"However, I would not build all three simultaneously."}</p>
      <h2>{"05. The MVP I would prioritise"}</h2>
      <ArticlePhoto
        src={section05Photo} width={1100} height={1650}
        alt="A smartphone displaying a route inside a car"
        caption="Better address information can improve the odds of a successful first attempt."
        source="https://www.pexels.com/photo/person-holding-black-android-smartphone-6169861/"
      />
      <p>{"My first experiment would focus on "}<strong>{"proactive availability confirmation for high-risk deliveries"}</strong>{"."}</p>
      <p>{"It is narrower than rebuilding the routing engine, requires fewer operational dependencies, and could reveal whether customer availability is a meaningful cause of failed attempts."}</p>
      <p>{"The pilot would target selected urban delivery clusters with sufficient failed-attempt volume."}</p>
      <p>{"Eligible customers might receive a simple availability confirmation or a limited choice of feasible delivery windows."}</p>
      <p>{"The system would then communicate that information to the dispatch process."}</p>
      <p>{"I would avoid promising precise one-hour windows before confirming that the network can reliably fulfil them."}</p>
      <p>{"The MVP has one central hypothesis:"}</p>
      <p><em>{"Providing actionable customer-availability information before dispatch will reduce avoidable repeat attempts without increasing overall delivery cost."}</em></p>
      <p>{"If that hypothesis holds, availability signals could subsequently inform dynamic route sequencing."}</p>
      <p>{"If it doesn't, the team should investigate other failure causes rather than expanding the feature."}</p>
      <h2>{"06. The unit economics behind the idea"}</h2>
      <ArticlePhoto
        src={section06Photo} width={1100} height={733}
        alt="Two warehouse workers handle a parcel in an aisle lined with boxes"
        caption="Handling and repeat attempts both factor into the cost of completing a delivery."
        source="https://www.pexels.com/photo/workers-walking-along-aisle-in-warehouse-4487383/"
      />
      <p>{"Consider a hypothetical operation processing 100,000 shipments."}</p>
      <p>{"Assume:"}</p>
      <ul>
        <li>{"12% require an additional delivery attempt."}</li>
        <li>{"Each additional attempt costs ₹35."}</li>
        <li>{"The intervention reduces the additional-attempt rate to 9%."}</li>
        <li>{"The intervention costs ₹40,000 across the cohort."}</li>
      </ul>
      <p>{"These are illustrative assumptions, not Delhivery's reported operating figures."}</p>
      <table aria-label="Illustrative delivery costs before and after intervention">
        <thead><tr><th scope="col">{"Metric"}</th><th scope="col">{"Before"}</th><th scope="col">{"After"}</th></tr></thead>
        <tbody>
          <tr><td>{"Shipments"}</td><td>{"100,000"}</td><td>{"100,000"}</td></tr>
          <tr><td>{"Additional-attempt rate"}</td><td>{"12%"}</td><td>{"9%"}</td></tr>
          <tr><td>{"Additional attempts"}</td><td>{"12,000"}</td><td>{"9,000"}</td></tr>
          <tr><td>{"Additional-attempt cost"}</td><td>{"₹4,20,000"}</td><td>{"₹3,15,000"}</td></tr>
          <tr><td>{"Intervention cost"}</td><td>{"₹0"}</td><td>{"₹40,000"}</td></tr>
          <tr><td>{"Total relevant cost"}</td><td>{"₹4,20,000"}</td><td>{"₹3,55,000"}</td></tr>
        </tbody>
      </table>
      <p><strong>{"Illustrative net savings: ₹65,000 per 100,000 shipments, or ₹0.65 per shipment."}</strong></p>
      <p>{"That may appear small, but modest unit-cost improvements can become financially meaningful at scale."}</p>
      <p>{"A real financial model would also include fuel, labour time, route changes, handling, customer support, returns, and service-level penalties."}</p>
      <p>{"Most importantly, the experiment would need to establish that the intervention caused the improvement."}</p>
      <h2>{"07. Measuring whether the product actually works"}</h2>
      <p>{"My primary metric would be:"}</p>
      <p><strong>{"Contribution per successfully delivered shipment."}</strong></p>
      <p>{"This captures the relationship between delivery outcomes and their economic cost."}</p>
      <p>{"I would support it with the following metrics:"}</p>
      <table aria-label="Delivery experiment metrics">
        <thead><tr><th scope="col">{"Metric"}</th><th scope="col">{"Purpose"}</th></tr></thead>
        <tbody>
          <tr><td>{"First-attempt delivery success"}</td><td>{"Measures reduction in repeat visits"}</td></tr>
          <tr><td>{"Cost per successful delivery"}</td><td>{"Evaluates operating efficiency"}</td></tr>
          <tr><td>{"On-time delivery rate"}</td><td>{"Protects customer experience"}</td></tr>
          <tr><td>{"Attempts per delivered shipment"}</td><td>{"Tracks repeated delivery effort"}</td></tr>
          <tr><td>{"Successful stops per productive hour"}</td><td>{"Measures route productivity"}</td></tr>
          <tr><td>{"Return-to-origin rate"}</td><td>{"Identifies unresolved deliveries"}</td></tr>
          <tr><td>{"Delivery executive earnings per hour"}</td><td>{"Protects workforce economics"}</td></tr>
          <tr><td>{"Customer complaints"}</td><td>{"Detects service deterioration"}</td></tr>
        </tbody>
      </table>
      <h3>{"Experiment design"}</h3>
      <p>{"I would randomise comparable delivery clusters into control and treatment groups."}</p>
      <p>{"Control clusters would continue with existing processes. Treatment clusters would receive availability confirmation for eligible shipments."}</p>
      <p>{"Cluster-level assignment would help account for interactions between shipments sharing the same routes."}</p>
      <p>{"The analysis would control for differences in density, shipment mix, staffing, and seasonal demand."}</p>
      <p>{"Before launch, the team would define the sample size, experiment duration, and minimum economically meaningful improvement using baseline data."}</p>
      <p>{"A successful pilot would demonstrate better contribution per successful delivery without unacceptable deterioration in delivery reliability, customer satisfaction, or worker earnings."}</p>
      <h2>{"08. The trade-offs that matter"}</h2>
      <p>{"Operational efficiency is not the same as cutting costs indiscriminately."}</p>
      <p><strong>{"Efficiency versus reliability."}</strong>{" Reducing spare capacity can improve short-term utilisation while making the network more vulnerable to disruptions."}</p>
      <p><strong>{"Automation versus local knowledge."}</strong>{" Delivery executives often understand neighbourhood restrictions and customer behaviour that centralised systems may overlook."}</p>
      <p><strong>{"Customer convenience versus route flexibility."}</strong>{" Precise delivery windows can improve the experience but complicate dispatch planning."}</p>
      <p><strong>{"Prediction versus fairness."}</strong>{" Historical delivery difficulties should not cause certain neighbourhoods or customers to receive systematically worse service."}</p>
      <p>{"The optimisation problem must therefore include constraints around delivery commitments, safety, fairness, and workforce sustainability."}</p>
      <p>{"A route that saves fuel but increases failed deliveries is not necessarily better."}</p>
      <p>{"Neither is a route that maximises stops per hour by creating unreasonable pressure on delivery executives."}</p>
      <h2>{"09. What would change my mind?"}</h2>
      <p>{"I would reject the proposal if customer unavailability accounted for only a small share of avoidable delivery failures."}</p>
      <p>{"I would also reconsider it if confirmation messages generated little actionable information or created more dispatch complexity than savings."}</p>
      <p>{"If the pilot reduced repeat attempts but increased route distance, missed commitments, or labour costs enough to offset the benefit, the economic case would weaken."}</p>
      <p>{"And if existing Delhivery systems already captured most of the available value, another product layer might be unnecessary."}</p>
      <p>{"The goal is not to introduce more automation."}</p>
      <p>{"It is to solve a measurable operational problem using the simplest effective intervention."}</p>
      <h2>{"Final takeaway"}</h2>
      <p>{"Delhivery's business demonstrates how closely logistics performance depends on network scale, service quality, and operational efficiency."}</p>
      <p>{"The next meaningful product improvement may not be a new feature customers can see."}</p>
      <p>{"It could be fewer unsuccessful attempts, better sequencing decisions, more reliable delivery windows, or reduced handling costs."}</p>
      <p>{"These changes can strengthen customer experience and business economics simultaneously."}</p>
      <p><strong>{"The best route isn't necessarily the shortest. It's the one that delivers the promised outcome at the lowest sustainable cost."}</strong></p>
      <p>{"Sometimes, the strongest product feature is the operating cost a company no longer has to incur."}</p>
      <hr />
      <h3>{"Research sources"}</h3>
      <ol>
        <li><a href="https://www.delhivery.com/uploads/2026/04/EarningsPresentation_Q4FY26.pdf">{"Delhivery, "}<em>{"FY2026 Q4 and Full-Year Earnings Presentation"}</em>{", May 2026."}</a></li>
        <li><a href="https://www.delhivery.com/uploads/2026/04/PressRelease_Q4FY26.pdf">{"Delhivery, "}<em>{"FY2026 Results Press Release"}</em>{", May 16, 2026."}</a></li>
        <li><a href="https://www.delhivery.com/uploads/2026/04/LetterToShareholders_Q4FY26.pdf">{"Delhivery, "}<em>{"Q4 FY2026 Shareholder Letter"}</em>{"."}</a></li>
        <li><a href="https://www.delhivery.com/uploads/2026/10/LetterToShareholders_Q2FY27.pdf">{"Delhivery, "}<em>{"Q2 FY2027 Shareholder Letter"}</em>{", October 2026."}</a></li>
        <li><a href="https://www.delhivery.com/company/investor-relations">{"Delhivery, "}<em>{"Investor Relations"}</em>{"."}</a></li>
      </ol>
      <p><em>{"Disclosure: This is an independent product strategy analysis. The proposed Delivery Efficiency Engine, experiment design, and numerical cost example are illustrative. They do not represent Delhivery's internal roadmap or measured operational results."}</em></p>
    </>
  ),
} satisfies WritingPost
