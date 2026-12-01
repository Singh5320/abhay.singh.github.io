import section08Photo from '../assets/article-bigcommerce-08.jpg'
import section04Photo from '../assets/article-bigcommerce-04.jpg'
import section07Photo from '../assets/article-bigcommerce-07.jpg'
import section02Photo from '../assets/article-bigcommerce-02.jpg'
import { ArticlePhoto } from '../components/ui/ArticlePhoto'
import cover from '../assets/writing-bigcommerce.jpg'
import type { WritingPost } from '../config/writing'

export const bigcommerce = {
  title: "What If Your Best Salesperson Wasn't Human?",
  slug: 'bigcommerce-ai-shopping-agent',
  date: '2026-12-01',
  category: 'AI & Technology',
  tags: ['AI Shopping Agents', 'Conversational Commerce', 'Product Discovery', 'AI Evaluation'],
  subtitle: "BigCommerce Shopping Agent | AI Product Strategy, Conversational Commerce & Customer Trust",
  excerpt: 'How an AI shopping assistant could help customers make better decisions while improving merchant economics.',
  readingTime: "9 min read",
  cover: { src: cover, alt: 'A shopper browsing footwear on a laptop with a card in hand', caption: 'Photo by Julio Carballo on Pexels.', sourceUrl: 'https://www.pexels.com/photo/a-woman-shopping-for-footwear-online-4155910/' },
  body: (
    <>
      <p>{"Original LinkedIn draft: November 26, 2026"}</p>
      <h2>{"The problem isn't finding products. It's deciding what to buy."}</h2>
      <p>{"Imagine shopping for a pair of noise-cancelling headphones."}</p>
      <p>{"You open an online store and find 47 options."}</p>
      <p>{"Every product claims exceptional sound quality. Reviews disagree. Some headphones have better battery life, others offer better noise cancellation, and a few cost twice as much without clearly explaining why."}</p>
      <p>{"You open six browser tabs, watch two YouTube reviews, and compare specifications."}</p>
      <p>{"Twenty minutes later, you still haven't made a decision."}</p>
      <p>{"Now imagine typing:"}</p>
      <blockquote>{"“I travel frequently, need strong noise cancellation, wear glasses, and don't want to spend more than $250. Which headphones should I buy?”"}</blockquote>
      <p>{"Instead of returning another list of products, an assistant asks one relevant question, compares three suitable options, explains the compromises, and recommends the product that best matches your needs."}</p>
      <p>{"That's the promise of conversational commerce."}</p>
      <p>{"But it also introduces a difficult product question:"}</p>
      <p>{"Should an AI shopping assistant optimise for selling more products, or helping customers make better buying decisions?"}</p>
      <p>{"Those goals overlap, but they aren't always identical."}</p>
      <h2>{"01. What BigCommerce actually launched"}</h2>
      <p>{"On November 16, 2026, Commerce.com announced Shopping Agent for eligible BigCommerce merchants."}</p>
      <p>{"The product brings a configurable AI shopping assistant into a merchant's storefront."}</p>
      <p>{"According to the company's announcement, Shopping Agent supports personalised discovery, product comparisons, conversational context, and guidance through adding items to the cart and checkout."}</p>
      <p>{"The company also introduced conversational storefront search across paid BigCommerce plans, combining traditional keyword matching with semantic understanding."}</p>
      <p>{"The distinction matters."}</p>
      <p>{"Conversational search helps customers find relevant products using natural language."}</p>
      <p>{"A shopping agent goes further by interpreting needs, comparing alternatives, answering questions, and supporting purchase decisions."}</p>
      <p>{"The merchant can configure the assistant's brand identity and instructions. BigCommerce also describes product-data grounding, uncertainty handling, and human escalation as part of its offering."}</p>
      <p>{"These are existing capabilities, not features I am claiming BigCommerce overlooked."}</p>
      <p>{"The interesting question is how to evaluate whether those capabilities improve customer decisions and merchant economics."}</p>
      <h2>{"02. The three customer problems worth solving"}</h2>
      <ArticlePhoto
        src={section02Photo} width={1100} height={1650}
        alt="Rows of skincare products and cosmetics on store shelves"
        caption="A broad assortment gives shoppers more options and makes it harder to compare them."
        source="https://www.pexels.com/photo/beauty-products-on-shelves-3735625/"
      />
      <p>{"I would focus on three problems."}</p>
      <h3>{"Decision fatigue"}</h3>
      <p>{"Large catalogs give shoppers more options, but more options don't always make decisions easier."}</p>
      <p>{"When products have similar specifications and prices, customers must spend time identifying meaningful differences."}</p>
      <p>{"An AI assistant could reduce this comparison effort."}</p>
      <p>{"However, reducing the number of products shown is only valuable if the remaining options genuinely match the customer's requirements."}</p>
      <h3>{"Low recommendation trust"}</h3>
      <p>{"Traditional recommendation systems frequently rely on signals such as browsing history, popularity, similarity, and purchase behaviour."}</p>
      <p>{"Those signals can be useful, but shoppers may not understand why a particular product was recommended."}</p>
      <p>{"Conversational interfaces create an opportunity to explain recommendations in terms customers recognise."}</p>
      <p>{"For example:"}</p>
      <blockquote>{"“I recommended this model because it meets your budget, supports multipoint Bluetooth, and offers the battery life you requested. Its main drawback is its weight.”"}</blockquote>
      <p>{"A recommendation becomes more useful when it communicates the evidence and limitations behind the decision."}</p>
      <h3>{"Personalised guidance"}</h3>
      <p>{"A customer shopping for their first camera needs different assistance from an experienced photographer upgrading equipment."}</p>
      <p>{"The first may need explanations of basic concepts."}</p>
      <p>{"The second may care about lens compatibility, sensor performance, and workflow integration."}</p>
      <p>{"A well-designed agent should adjust its guidance to the customer's knowledge, intent, and decision complexity."}</p>
      <p>{"The objective isn't simply to personalise the product list."}</p>
      <p>{"It's to personalise the decision-making process."}</p>
      <h2>{"03. Which customers should we prioritise?"}</h2>
      <p>{"I would not begin by offering an equally elaborate AI experience to every visitor."}</p>
      <p>{"Three customer segments appear particularly promising."}</p>
      <h3>{"First-time shoppers with unclear needs"}</h3>
      <p>{"These customers may know the problem they want to solve without knowing which product specifications matter."}</p>
      <p>{"They benefit from guided discovery and simple explanations."}</p>
      <h3>{"High-intent shoppers comparing alternatives"}</h3>
      <p>{"These customers have already narrowed their choices but need help understanding trade-offs."}</p>
      <p>{"They may benefit from structured, evidence-based comparisons."}</p>
      <h3>{"Customers buying expensive or technically complex products"}</h3>
      <p>{"For categories such as electronics, specialist equipment, and high-consideration purchases, incorrect recommendations can create costly returns and dissatisfaction."}</p>
      <p>{"Here, accurate guidance may be more valuable than rapid conversion."}</p>
      <p>{"My initial pilot would prioritise high-intent comparison shoppers in a category with sufficiently structured product data."}</p>
      <p>{"Their task is relatively clear, and product recommendation quality can be evaluated against explicit requirements."}</p>
      <h2>{"04. What I would include in the MVP"}</h2>
      <ArticlePhoto
        src={section04Photo} width={1100} height={1650}
        alt="Leather shoes arranged on a store shelf"
        caption="Recommendations are more useful when shoppers can see what makes each option different."
        source="https://www.pexels.com/photo/a-man-arranging-leather-shoes-in-display-at-a-store-5264901/"
      />
      <p>{"I would design the MVP around four capabilities."}</p>
      <h3>{"Conversational needs discovery"}</h3>
      <p>{"The assistant should ask only questions that meaningfully improve its recommendation."}</p>
      <p>{"For headphones, these might concern budget, primary usage, compatibility, and comfort requirements."}</p>
      <p>{"Asking ten questions before showing any products creates a new form of friction."}</p>
      <p>{"A useful agent should know when it has enough information to proceed."}</p>
      <h3>{"Evidence-based product comparison"}</h3>
      <p>{"The agent should compare a small set of relevant products using verified attributes."}</p>
      <p>{"Each recommendation should explain:"}</p>
      <p>{"Why the product matches the customer's needs."}</p>
      <p>{"Which requirements it satisfies."}</p>
      <p>{"What trade-offs the customer should consider."}</p>
      <p>{"Which information remains uncertain."}</p>
      <p>{"The interface should provide access to original product specifications rather than requiring customers to trust the AI's summary."}</p>
      <h3>{"Uncertainty handling"}</h3>
      <p>{"When product information is missing, contradictory, or outdated, the assistant should not invent an answer."}</p>
      <p>{"It should explain the limitation, request clarification, or offer a human escalation path."}</p>
      <p>{"For compatibility-critical purchases, this becomes especially important."}</p>
      <p>{"An inaccurate recommendation may produce a conversion today and a return tomorrow."}</p>
      <h3>{"Human escalation"}</h3>
      <p>{"Some decisions require specialised knowledge or additional verification."}</p>
      <p>{"The assistant should recognise when it cannot confidently answer a question and transfer the relevant context to a human support representative."}</p>
      <p>{"This should be treated as successful task routing, not necessarily an AI failure."}</p>
      <p>{"A good product doesn't need the AI to handle everything."}</p>
      <p>{"It needs the customer to reach the right outcome."}</p>
      <h2>{"05. The uncomfortable question: Who does the agent work for?"}</h2>
      <p>{"An AI shopping assistant exists inside a commercial environment."}</p>
      <p>{"The retailer wants to increase sales and profitability."}</p>
      <p>{"The customer wants a suitable product at an acceptable price."}</p>
      <p>{"These interests often align, but conflicts are possible."}</p>
      <p>{"Imagine two headphones:"}</p>
      <p>{"Product A costs $180, matches the customer's requirements, and has a lower merchant margin."}</p>
      <p>{"Product B costs $260, provides little additional value for this particular customer, but generates a higher margin."}</p>
      <p>{"Which product should the assistant recommend?"}</p>
      <p>{"If the system systematically favours the higher-margin option without disclosing the relevant trade-offs, it may increase immediate revenue while weakening customer trust."}</p>
      <p>{"That is why I would separate recommendation relevance from commercial optimisation."}</p>
      <p>{"First, the system should identify products that genuinely satisfy customer requirements."}</p>
      <p>{"Then, among sufficiently suitable alternatives, the merchant can consider legitimate business factors such as availability, delivery reliability, and profitability."}</p>
      <p>{"The customer should never receive fabricated claims or hidden distortions designed to justify a commercially preferred product."}</p>
      <p>{"The most defensible AI shopping agent is one that earns the right to influence a purchase."}</p>
      <h2>{"06. How I would measure success"}</h2>
      <p>{"I would avoid using chatbot engagement or recommendation clicks as the primary success metric."}</p>
      <p>{"A customer could spend ten minutes talking to an AI assistant and still leave without making a better decision."}</p>
      <p>{"My primary business metric would be:"}</p>
      <p>{"Incremental contribution profit per eligible shopping session."}</p>
      <p>{"This accounts for additional orders while considering discounts, variable operating costs, returns, and other contribution effects."}</p>
      <p>{"I would evaluate it alongside several guardrails."}</p>
      <table aria-label="Shopping Agent evaluation metrics">
        <thead><tr><th scope="col">{"Metric"}</th><th scope="col">{"Purpose"}</th></tr></thead>
        <tbody>
          <tr><td>{"Incremental conversion rate"}</td><td>{"Determine whether the agent creates additional purchases"}</td></tr>
          <tr><td>{"Recommendation relevance"}</td><td>{"Measure whether suggestions satisfy stated requirements"}</td></tr>
          <tr><td>{"Factual accuracy"}</td><td>{"Identify unsupported or incorrect product claims"}</td></tr>
          <tr><td>{"Task completion"}</td><td>{"Assess whether shoppers find a suitable product or answer"}</td></tr>
          <tr><td>{"Return rate by recommendation cohort"}</td><td>{"Detect potentially costly mismatches"}</td></tr>
          <tr><td>{"Customer-reported decision confidence"}</td><td>{"Understand whether the assistant reduces uncertainty"}</td></tr>
          <tr><td>{"Human escalation success"}</td><td>{"Assess whether unresolved questions receive useful support"}</td></tr>
          <tr><td>{"AI cost per assisted session"}</td><td>{"Evaluate operational sustainability"}</td></tr>
        </tbody>
      </table>
      <p>{"I would also track repeat usage and subsequent customer satisfaction."}</p>
      <p>{"The key is to evaluate the entire purchase outcome, not just the moment a product enters the cart."}</p>
      <h2>{"07. The experiment I would run"}</h2>
      <ArticlePhoto
        src={section07Photo} width={1100} height={1648}
        alt="A shopper holds a smartphone and credit card"
        caption="Test whether guided shopping helps customers make better purchase decisions."
        source="https://www.pexels.com/photo/a-person-using-a-smartphone-doing-online-shopping-8938731/"
      />
      <p>{"I would compare three experiences using randomised assignment."}</p>
      <h3>{"Control: Standard storefront"}</h3>
      <p>{"Customers browse, search, filter, and compare products using the existing interface."}</p>
      <h3>{"Treatment A: AI-assisted discovery"}</h3>
      <p>{"Customers can describe their needs and receive personalised product suggestions."}</p>
      <h3>{"Treatment B: AI-assisted discovery with evidence-based comparisons"}</h3>
      <p>{"Customers receive the same discovery capabilities, plus explicit reasoning, product trade-offs, and uncertainty disclosures."}</p>
      <p>{"The experiment would run across a sufficiently large sample within one or more suitable product categories."}</p>
      <p>{"Before launch, the team would define eligible traffic, the minimum detectable effect, experiment duration, and exclusion rules."}</p>
      <p>{"The analysis would distinguish first-time shoppers, high-intent comparison shoppers, and customers considering high-value products."}</p>
      <p>{"The central hypothesis:"}</p>
      <p>{"Evidence-based guidance will improve purchase decisions and incremental contribution profit more effectively than conversational recommendations alone."}</p>
      <p>{"However, I'd expect some segments to show no benefit."}</p>
      <p>{"Customers buying familiar, inexpensive products may prefer traditional search and filtering."}</p>
      <p>{"The experiment should identify where conversational assistance adds value rather than assuming it belongs everywhere."}</p>
      <h2>{"08. The real competitive advantage may be product data"}</h2>
      <ArticlePhoto
        src={section08Photo} width={1100} height={1467}
        alt="Three boxed products displayed on a white shelf"
        caption="Structured product data gives a shopping assistant concrete details to compare."
        source="https://www.pexels.com/photo/minimalist-shelf-display-with-products-33733875/"
      />
      <p>{"A shopping agent is only as reliable as the information available to it."}</p>
      <p>{"If a merchant's catalog contains incomplete compatibility information, outdated prices, inconsistent attributes, or missing product documentation, an AI model cannot reliably compensate by generating more persuasive language."}</p>
      <p>{"It may instead produce convincing but incorrect recommendations."}</p>
      <p>{"This creates a less glamorous but potentially more defensible opportunity."}</p>
      <p>{"Merchants that invest in structured attributes, accurate inventory, reliable product documentation, and well-maintained catalogs may be better positioned to benefit from AI-assisted shopping."}</p>
      <p>{"BigCommerce's broader agentic-commerce strategy recognises the importance of product information and infrastructure."}</p>
      <p>{"My interpretation is that catalog quality could become a competitive advantage in conversational commerce, particularly for complex product categories."}</p>
      <p>{"The interface attracts attention."}</p>
      <p>{"The underlying data determines whether its answers deserve trust."}</p>
      <h2>{"09. What could go wrong?"}</h2>
      <p>{"Several failure modes deserve attention."}</p>
      <p>{"Hallucinated specifications. The assistant confidently invents a product capability."}</p>
      <p>{"Over-personalisation. The system makes assumptions based on limited behaviour and excludes useful alternatives."}</p>
      <p>{"Commercial bias. Recommendations disproportionately favour high-margin or promoted products."}</p>
      <p>{"Excessive questioning. The agent creates more work than traditional filters."}</p>
      <p>{"Operating costs. Model inference and human escalation costs exceed the incremental contribution generated."}</p>
      <p>{"False confidence. Customers rely on explanations that sound authoritative but lack adequate evidence."}</p>
      <p>{"Each risk requires a different mitigation."}</p>
      <p>{"No single prompt or model-quality score can establish that the complete shopping experience is safe, useful, and profitable."}</p>
      <h2>{"10. What would change my mind?"}</h2>
      <p>{"I would reconsider the investment if controlled experiments showed that shoppers preferred conventional filters, product pages, and comparison tables."}</p>
      <p>{"I would also question the strategy if recommendation errors increased returns, if customers distrusted the assistant's explanations, or if operating costs outweighed incremental profit."}</p>
      <p>{"And if better catalog structure improved the existing shopping experience more than an AI assistant did, I would prioritise catalog improvements first."}</p>
      <p>{"AI should be the solution only when it produces a better outcome than simpler alternatives."}</p>
      <h2>{"Final takeaway"}</h2>
      <p>{"BigCommerce's Shopping Agent represents a meaningful shift from static product discovery toward conversational assistance."}</p>
      <p>{"But the success of AI commerce shouldn't be judged by how human the assistant sounds or how many conversations it generates."}</p>
      <p>{"The real test is whether it helps shoppers make confident, accurate decisions while improving merchant economics."}</p>
      <p>{"Sometimes that means recommending a product."}</p>
      <p>{"Sometimes it means explaining why a cheaper option is sufficient."}</p>
      <p>{"And sometimes it means admitting that the available products don't meet the customer's needs."}</p>
      <p>{"The best AI salesperson sometimes recommends nothing."}</p>
      <p>{"Because in the long run, trust may be more valuable than one additional transaction."}</p>
      <h2>{"Sources and research notes"}</h2>
      <p><a href="https://investors.commerce.com/node/13231/pdf">{"Commerce.com, Commerce Introduces Shopping Agent to Enable Conversational Shopping for BigCommerce Merchants, November 16, 2026."}</a></p>
      <p><a href="https://www.bigcommerce.com/product/shopping-agent/">{"BigCommerce, Shopping Agent: Your BigCommerce AI Shopping Assistant. Official product capabilities, grounding, escalation, and configuration."}</a></p>
      <p><a href="https://www.bigcommerce.com/product/agentic-commerce/">{"BigCommerce, Agentic Commerce Platform. Product-data infrastructure, conversational search, and agent-enabled commerce."}</a></p>
      <p><a href="https://www.bigcommerce.com/blog/webmcp-browser-ai-agents/">{"BigCommerce, WebMCP: Bringing Browser-Based AI Agents to BigCommerce Storefronts, October 21, 2026."}</a></p>
      <p>{"Disclosure: This article is an independent product analysis. The proposed prioritisation, MVP framework, experimental design, and business hypotheses are my own. They are not claims about BigCommerce's internal roadmap or verified product outcomes."}</p>
    </>
  ),
} satisfies WritingPost
