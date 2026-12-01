import section09Photo from '../assets/article-klaviyo-09.jpg'
import section03Photo from '../assets/article-klaviyo-03.jpg'
import section01Photo from '../assets/article-klaviyo-01.jpg'
import { ArticlePhoto } from '../components/ui/ArticlePhoto'
import cover from '../assets/writing-klaviyo.jpg'
import recovery from '../assets/klaviyo-recovery.jpg'
import measurement from '../assets/klaviyo-measurement.jpg'
import attention from '../assets/klaviyo-attention.jpg'
import type { WritingPost } from '../config/writing'

export const klaviyo = {
  title: "Klaviyo: Why the Best Cart Recovery Message Might Be No Message at All",
  slug: 'klaviyo-cart-recovery',
  date: '2026-11-26',
  category: 'Growth & Experimentation',
  tags: ['Lifecycle Marketing', 'Conversion Optimisation', 'A/B Testing', 'Incrementality'],
  subtitle: "An independent product strategy analysis | E-commerce, Growth, Experimentation & Unit Economics",
  excerpt: 'A product strategy analysis of when abandoned-cart messages create incremental profit and when silence may be the better choice.',
  readingTime: '11 min read',
  cover: { src: cover, alt: 'An empty miniature shopping cart with a yellow handle', caption: 'Photo by Sora Shimazaki on Pexels.', sourceUrl: 'https://www.pexels.com/photo/close-up-of-a-miniature-shopping-cart-5926226/' },
  body: (
    <>
      <h2>{"The abandoned cart paradox"}</h2>
      <p>{"You add a pair of sneakers to your cart."}</p>
      <p>{"You check the delivery date, compare prices on another website, and close the tab."}</p>
      <p>{"Two hours later, an email arrives."}</p>
      <p>{"“Still thinking it over?”"}</p>
      <p>{"The next morning, another reminder appears. This time, there's a 10% discount."}</p>
      <p>{"You buy the sneakers."}</p>
      <p>{"The brand's marketing dashboard records a recovered purchase. The campaign receives credit for generating revenue. The team celebrates another successful automation."}</p>
      <p>{"But there's a question the dashboard may not answer."}</p>
      <p><strong>{"Would you have purchased those sneakers anyway?"}</strong></p>
      <p>{"Perhaps you were always going to return after work. Perhaps delivery uncertainty was the only issue. Or perhaps the discount genuinely changed your decision."}</p>
      <p>{"These scenarios look identical in a conventional attribution report, but their business value is different."}</p>
      <p>{"That distinction creates one of the most interesting product problems in e-commerce marketing: maximising attributed conversions does not necessarily maximise incremental profit."}</p>
      <h2>{"01. Why abandoned carts matter"}</h2>
      <ArticlePhoto
        src={section01Photo} width={1100} height={734}
        alt="An online checkout open on a laptop"
        caption="A cart shows interest but rarely tells you why a shopper stopped."
        source="https://www.pexels.com/photo/pizza-couple-laptop-girl-6407760/"
      />
      <p>{"According to Baymard Institute's 2026 compilation of 50 cart-abandonment studies, the average documented cart-abandonment rate is approximately 70%."}</p>
      <p>{"But not every abandoned cart represents a lost sale."}</p>
      <p>{"Baymard's consumer research found that 42% of surveyed US shoppers had abandoned a cart because they were browsing or weren't ready to purchase."}</p>
      <p>{"Among respondents reporting reasons other than just browsing, 40% cited excessive additional costs, 20% slow delivery, and 19% concerns about payment security."}</p>
      <p>{"These are different problems requiring different solutions."}</p>
      <p>{"Someone who encounters unexpected shipping fees may need better price transparency. Someone worried about product quality may need evidence from reviews or a clearer return policy. Someone comparing several products may simply need more time."}</p>
      <p>{"Treating every abandoned cart as a request for a discount misunderstands customer behaviour."}</p>
      <p>{"The important product question isn't just how to bring shoppers back."}</p>
      <p>{"It's "}<strong>{"why they left, what would change their decision, and whether an intervention creates enough additional value to justify its cost."}</strong></p>
      <h2>{"02. What Klaviyo already does"}</h2>
      <p>{"Klaviyo provides marketing automation and customer-data capabilities that help brands create personalised email, SMS, and other customer communication flows."}</p>
      <p>{"Its abandoned-cart workflows already support conditional branching, customer segmentation, time delays, purchase-based suppression, and personalised content."}</p>
      <p>{"Its guidance generally advises against including a coupon in the first abandoned-cart email and describes how brands can distinguish new purchasers from returning customers."}</p>
      <p>{"More recently, Klaviyo has documented Discount Affinity capabilities that allow merchants to differentiate deal-seeking customers from those more likely to purchase at full price."}</p>
      <p>{"This matters because the opportunity is not to invent behavioural segmentation for Klaviyo."}</p>
      <p><strong>{"The opportunity is to make incremental business value, rather than attributed revenue alone, a stronger organising principle for recovery decisions."}</strong></p>
      <p>{"A retailer using Klaviyo can already configure many of the interventions discussed here. My proposal concerns how a more explicitly incrementality-aware decision system could evaluate and optimise them."}</p>
      <h2>{"03. The data makes the opportunity interesting"}</h2>
      <ArticlePhoto
        src={section03Photo} width={1100} height={728}
        alt="A laptop and envelopes on a desk"
        caption="A reminder can receive credit for an order that would have happened anyway."
        source="https://www.pexels.com/photo/close-up-photo-of-laptop-on-white-surface-293333/"
      />
      <p>{"Klaviyo's 2026 abandoned-cart benchmark report found:"}</p>
      <ul>
        <li>{"Average email revenue per recipient: $6.77."}</li>
        <li>{"Average SMS revenue per recipient: $4.48."}</li>
        <li>{"Average abandoned-cart email click rate: approximately 6%."}</li>
      </ul>
      <p>{"These benchmarks establish that abandoned-cart flows can be commercially valuable."}</p>
      <p>{"However, revenue per recipient is an attributed-performance metric. It is not automatically an estimate of causal incremental revenue."}</p>
      <p>{"An abandoned-cart message might receive credit for a purchase that would have occurred without it."}</p>
      <p>{"A campaign might also encourage a customer to buy sooner without increasing the number of orders ultimately placed."}</p>
      <p>{"Or a discount might increase conversion while reducing the margin earned on purchases that would otherwise have occurred at full price."}</p>
      <p>{"None of these possibilities proves that cart recovery is ineffective. They demonstrate why attribution and incrementality must be evaluated separately."}</p>
      <h2>{"04. The hidden cost of recovering everyone"}</h2>
      <p>{"Consider a hypothetical online retailer selling a product for $100."}</p>
      <p>{"Suppose the retailer earns $40 in contribution before promotional discounts."}</p>
      <p>{"Now assume it offers an $8 discount to every recovered customer."}</p>
      <p>{"The offer may increase the number of orders, but it also reduces contribution from shoppers who would have bought without an incentive."}</p>
      <p>{"Here's an illustrative experiment involving 1,000 eligible cart abandoners per group."}</p>
      <table>
        <thead><tr><th scope="col">{"Metric"}</th><th scope="col">{"No-message control"}</th><th scope="col">{"Discount-message treatment"}</th></tr></thead>
        <tbody>
          <tr><td>{"Eligible shoppers"}</td><td>{"1,000"}</td><td>{"1,000"}</td></tr>
          <tr><td>{"Purchase rate"}</td><td>{"8%"}</td><td>{"11%"}</td></tr>
          <tr><td>{"Orders"}</td><td>{"80"}</td><td>{"110"}</td></tr>
          <tr><td>{"Contribution before promotions"}</td><td>{"$3,200"}</td><td>{"$4,400"}</td></tr>
          <tr><td>{"Promotional discount cost"}</td><td>{"$0"}</td><td>{"$880"}</td></tr>
          <tr><td>{"Messaging cost"}</td><td>{"$0"}</td><td>{"$50"}</td></tr>
          <tr><td>{"Final contribution"}</td><td>{"$3,200"}</td><td>{"$3,470"}</td></tr>
        </tbody>
      </table>
      <p>{"The treatment generated 30 additional orders and $1,200 in incremental pre-discount contribution."}</p>
      <p>{"But after promotional and messaging costs, the incremental contribution is only "}<strong>{"$270 across 1,000 eligible shoppers"}</strong>{"."}</p>
      <p>{"That's $0.27 per eligible shopper."}</p>
      <p>{"The campaign appears successful, but its financial benefit is much smaller than the $11,000 of gross sales recorded in the treatment group."}</p>
      <p>{"These figures are fictional and assume the discount applies to all 110 treatment purchases, contribution is constant before discounts, and sending costs total $50. They illustrate the measurement principle, not Klaviyo's actual performance."}</p>
      <p>{"The lesson is not that discounts are bad. A profitable discount may be exactly the right intervention for customers who would otherwise leave."}</p>
      <p>{"The issue is using discounts without understanding their incremental effect."}</p>
      <h2>{"05. My proposed strategy: Contextual Recovery"}</h2>
      <figure>
        <img src={recovery} alt="Automation workflow example" loading="lazy" />
        <figcaption>{"Workflow reference: automation exit and restart conditions. The four proposed actions are described below."}</figcaption>
      </figure>
      <p>{"I would explore a product concept called "}<strong>{"Contextual Recovery"}</strong>{"."}</p>
      <p>{"Rather than sending everyone through a similar series of reminders, the system would choose among four actions based on customer context."}</p>
      <h3>{"A. Reassure"}</h3>
      <p>{"For first-time customers showing uncertainty, the message could address product quality, delivery guarantees, returns, or social proof."}</p>
      <p>{"The objective would be to reduce uncertainty without immediately reducing price."}</p>
      <h3>{"B. Remind"}</h3>
      <p>{"For customers who demonstrate purchase intent but appear temporarily distracted, a simple reminder may be sufficient."}</p>
      <p>{"The content should preserve the original cart, avoid artificial urgency, and make checkout easy to resume."}</p>
      <h3>{"C. Incentivise"}</h3>
      <p>{"For customers whose behaviour suggests price sensitivity, the retailer could test a limited and economically justified incentive."}</p>
      <p>{"A discount should depend on estimated incremental value, not merely customer eligibility."}</p>
      <p>{"The system should consider expected contribution, previous discounts, order value, product margin, and the risk of encouraging promotion-seeking behaviour."}</p>
      <h3>{"D. Suppress"}</h3>
      <p>{"Some customers may not need another message."}</p>
      <p>{"Examples include shoppers who recently purchased, people already receiving too many marketing communications, or customers with a high predicted probability of returning without intervention."}</p>
      <p>{"Suppression should also respect consent, channel restrictions, and customer preferences."}</p>
      <p>{"This fourth option is the most interesting."}</p>
      <p><strong>{"A system that optimises for messages sent will struggle to discover the value of silence."}</strong></p>
      <p>{"A system that optimises for incremental customer value can treat not sending as a legitimate product decision."}</p>
      <h2>{"06. How the decision engine might work"}</h2>
      <p>{"I would begin with interpretable rules and controlled experiments rather than immediately training a complex machine-learning model."}</p>
      <p>{"Potential inputs would include:"}</p>
      <table>
        <thead><tr><th scope="col">{"Signal"}</th><th scope="col">{"Possible decision relevance"}</th></tr></thead>
        <tbody>
          <tr><td>{"First-time versus returning customer"}</td><td>{"Different trust and familiarity needs"}</td></tr>
          <tr><td>{"Prior purchase frequency"}</td><td>{"Likelihood of returning without intervention"}</td></tr>
          <tr><td>{"Discount affinity"}</td><td>{"Potential sensitivity to incentives"}</td></tr>
          <tr><td>{"Cart contribution margin"}</td><td>{"Financial room for promotions"}</td></tr>
          <tr><td>{"Recent marketing exposure"}</td><td>{"Risk of excessive messaging"}</td></tr>
          <tr><td>{"Product category"}</td><td>{"Different consideration and purchase cycles"}</td></tr>
          <tr><td>{"Delivery cost and availability"}</td><td>{"Potential checkout friction"}</td></tr>
          <tr><td>{"Historical response to interventions"}</td><td>{"Evidence about what may work"}</td></tr>
        </tbody>
      </table>
      <p>{"Not every signal is a reliable indicator of abandonment intent."}</p>
      <p>{"A high cart value, for example, doesn't prove someone is hesitant about price. Similarly, opening several emails doesn't prove a person wants more messages."}</p>
      <p>{"The model should avoid treating weak correlations as established causes."}</p>
      <p>{"A practical first version could use simple rules with randomised exploration to learn which decisions work for which segments."}</p>
      <p>{"Over time, a contextual treatment-effect model could estimate the additional contribution expected from each action relative to no intervention."}</p>
      <p>{"The goal would be better decisions, not greater algorithmic complexity."}</p>
      <h2>{"07. Designing an experiment that measures real growth"}</h2>
      <figure>
        <img src={measurement} alt="E-commerce analytics illustration" loading="lazy" />
        <figcaption>{"E-commerce analytics illustration via Devimus. The proposed experiment measures incremental contribution profit."}</figcaption>
      </figure>
      <p>{"I would test the strategy through randomised assignment at the eligible customer or persistent profile level."}</p>
      <p>{"The experiment would contain four groups:"}</p>
      <p><strong>{"Group A — No recovery message"}</strong></p>
      <p>{"This would measure natural purchasing behaviour during the evaluation window."}</p>
      <p><strong>{"Group B — Standard recovery flow"}</strong></p>
      <p>{"This would preserve the retailer's existing recovery sequence."}</p>
      <p><strong>{"Group C — Contextual recovery without discounts"}</strong></p>
      <p>{"This would test whether better relevance and timing improve outcomes without promotional spending."}</p>
      <p><strong>{"Group D — Contextual recovery with selective incentives"}</strong></p>
      <p>{"This would evaluate whether targeted discounts generate sufficient incremental contribution to justify their cost."}</p>
      <p>{"Assignment would persist across relevant abandoned-cart events to reduce contamination from customers moving between treatments."}</p>
      <p>{"The team would also monitor customers exposed through overlapping channels, promotions, and other automated flows."}</p>
      <h3>{"Primary metric"}</h3>
      <p>{"Incremental contribution profit per eligible customer, measured over a predefined evaluation period."}</p>
      <p>{"Contribution profit would include order revenue less applicable product costs, discounts, fulfilment and payment costs, incremental messaging expenses, and other variable costs."}</p>
      <p>{"The exact accounting definition should be agreed with the finance team before testing."}</p>
      <h3>{"Secondary metrics"}</h3>
      <ul>
        <li>{"Incremental purchase conversion"}</li>
        <li>{"Incremental revenue per eligible customer"}</li>
        <li>{"Average promotional cost per order"}</li>
        <li>{"Repeat purchase rate"}</li>
        <li>{"Customer unsubscribe and complaint rates"}</li>
        <li>{"Email/SMS frequency per customer"}</li>
        <li>{"Longer-term customer value, where measurable"}</li>
      </ul>
      <p>{"The experiment should be powered around the primary economic outcome rather than choosing arbitrary targets such as a 20% conversion increase."}</p>
      <p>{"If the test is too small to distinguish meaningful effects, the correct conclusion may be that the evidence is insufficient."}</p>
      <h2>{"08. Why more engagement may be harmful"}</h2>
      <figure>
        <img src={attention} alt="Notification settings interface" loading="lazy" />
        <figcaption>{"Notification settings design by Jordan Hughes / Untitled UI, via Dribbble."}</figcaption>
      </figure>
      <p>{"The danger isn't limited to discounts."}</p>
      <p>{"Too much communication can also damage the customer relationship."}</p>
      <p>{"Research titled "}<em>{"Balancing Customer Engagement and Annoyance in Online Retail: Insights from a Field Experiment"}</em>{" examines the trade-off between short-term purchases and customer disengagement."}</p>
      <p>{"Its field-experiment findings suggest that greater promotional-email frequency can improve near-term sales while also increasing unsubscribe behaviour."}</p>
      <p>{"The researchers also find that reducing email frequency can produce better long-term outcomes for certain customer segments."}</p>
      <p>{"This is not direct evidence that Klaviyo cart-recovery messages have the same effects. It is relevant evidence that marketing intensity can produce opposing short- and long-term consequences."}</p>
      <p>{"The implication for product teams is that open rates, clicks, and immediate purchases cannot fully describe the quality of a communication strategy."}</p>
      <p>{"A successful intervention should improve customer outcomes without exhausting the customer's willingness to engage."}</p>
      <h2>{"09. The business and product trade-offs"}</h2>
      <ArticlePhoto
        src={section09Photo} width={1100} height={734}
        alt="Hands using a calculator alongside documents"
        caption="Discounts and delivery costs change the value of a recovered order."
        source="https://www.pexels.com/photo/a-person-using-calculator-7654591/"
      />
      <h3>{"Personalisation versus complexity"}</h3>
      <p>{"More segmentation can make messages more relevant, but highly customised systems require better data, experimentation infrastructure, and ongoing monitoring."}</p>
      <p>{"A simple, reliable flow may outperform a sophisticated system trained on poor-quality data."}</p>
      <h3>{"Revenue versus contribution profit"}</h3>
      <p>{"A high-value order isn't necessarily a high-margin order."}</p>
      <p>{"Optimising gross merchandise sales without considering discounts, returns, and fulfilment expenses may reward the wrong behaviour."}</p>
      <h3>{"Automation versus customer trust"}</h3>
      <p>{"Automated urgency, unnecessary reminders, and repeated discounts can make a brand feel manipulative."}</p>
      <p>{"Personalisation should reduce friction, not exploit hesitation."}</p>
      <h3>{"Short-term conversion versus long-term behaviour"}</h3>
      <p>{"Customers may learn to wait for predictable discounts."}</p>
      <p>{"A strategy that improves this week's campaign results could undermine future full-price purchasing."}</p>
      <p>{"To evaluate this risk, I would track promotional dependency and full-price purchase behaviour over subsequent orders."}</p>
      <h2>{"10. What would make me reject this proposal?"}</h2>
      <p>{"There are several reasons this strategy might not outperform existing recovery workflows."}</p>
      <p>{"First, the merchant's abandoned-cart volume might be too small to support reliable segment-level experiments."}</p>
      <p>{"Second, a well-configured existing Klaviyo flow may already capture much of the available incremental benefit."}</p>
      <p>{"Third, purchase decisions may depend primarily on checkout UX, product availability, or delivery costs that messaging cannot fix."}</p>
      <p>{"Fourth, the operational complexity of maintaining a decision engine might exceed its incremental profit."}</p>
      <p>{"In those cases, I'd favour simpler interventions."}</p>
      <p>{"For example, fixing unexpected shipping charges earlier in checkout may be more valuable than improving the sophistication of the email that follows."}</p>
      <p>{"The goal is not to make marketing automation more complicated."}</p>
      <p>{"It's to find the least expensive way to improve the customer's decision and the retailer's economics."}</p>
      <h2>{"Final takeaway"}</h2>
      <p>{"Klaviyo provides powerful tools for customer communication, segmentation, and automated recovery."}</p>
      <p>{"But the deeper opportunity for growth teams is to think beyond which message produces the most attributed revenue."}</p>
      <p>{"The more important questions are which customers need help, what kind of help changes their behaviour, and whether that change creates incremental business value."}</p>
      <p>{"For some customers, a reminder is enough."}</p>
      <p>{"For others, useful reassurance may matter more than a discount."}</p>
      <p>{"For a smaller group, a targeted incentive may be commercially justified."}</p>
      <p>{"And for customers who were going to return anyway, the best intervention might be no intervention at all."}</p>
      <p><strong>{"The best recovery strategy isn't the one that brings back the most carts. It's the one that creates the most incremental value without unnecessarily paying for purchases that would have happened anyway."}</strong></p>
      <hr />
      <h3>{"Research references"}</h3>
      <ol>
        <li><a href="https://www.klaviyo.com/blog/abandoned-cart-benchmarks">{"Klaviyo, "}<em>{"2026 Abandoned Cart Benchmark Report"}</em>{". Performance benchmarks for abandoned-cart email and SMS flows."}</a></li>
        <li><a href="https://help.klaviyo.com/hc/en-us/articles/115002779411">{"Klaviyo Help Center, "}<em>{"How to Create an Abandoned Cart Flow"}</em>{". Recommended flow construction, timing, incentives, and segmentation."}</a></li>
        <li><a href="https://help.klaviyo.com/hc/en-us/articles/58494282055323">{"Klaviyo Help Center, "}<em>{"Using Discount Affinity to Protect Margins"}</em>{". Behaviour-based promotion decisions."}</a></li>
        <li><a href="https://baymard.com/blog/cart-abandonment-rate">{"Baymard Institute, "}<em>{"Cart Abandonment Rate: 50 Statistics & Why People Abandon (2026)"}</em>{". Checkout abandonment research."}</a></li>
        <li><a href="https://www.columbia.edu/~wm2428/papers/customer_engagement.pdf"><em>{"Balancing Customer Engagement and Annoyance in Online Retail: Insights from a Field Experiment"}</em>{". Research on marketing frequency, sales, and customer disengagement."}</a></li>
      </ol>
      <p><em>{"Disclosure: This is an independent product analysis based on publicly available research. Contextual Recovery is a proposed strategy, not a claim that Klaviyo lacks these functions or is developing this specific system. The experiment and financial scenario are illustrative, not observed results."}</em></p>
    </>
  ),
} satisfies WritingPost
