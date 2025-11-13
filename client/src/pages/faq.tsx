import { SEOHead } from "@/components/seo-head";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FAQ() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "name": "Frequently Asked Questions - EVolution UTV",
    "description": "Comprehensive FAQ about Evolution Utility Task Vehicles including range, charging, maintenance, safety, cargo capacity, and customization.",
    "url": "/faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is an EVolution Utility Task Vehicle (UTV)?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "An EVolution UTV is a fully electric utility vehicle designed for work and utility applications. These vehicles feature box beds or flat beds for hauling cargo, equipment, and materials."
        }
      },
      {
        "@type": "Question", 
        "name": "How fast can EVolution UTVs go?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "These vehicles typically reach speeds up to 45mph, making them ideal for property work, farm operations, and light utility transportation."
        }
      },
      {
        "@type": "Question",
        "name": "Are EVolution UTVs street legal?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "EVolution UTVs can be street legal on many local roads when properly equipped, providing versatile transportation for utility work."
        }
      },
      {
        "@type": "Question",
        "name": "How far can a UTV travel on a charge?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ranges vary by model—up to 60 miles per charge depending on terrain, load, cargo weight, and driving conditions."
        }
      },
      {
        "@type": "Question",
        "name": "How long is the charging time?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Charging generally takes 6–8 hours using a standard household outlet with included charging equipment."
        }
      }
    ],
    "isPartOf": {
      "@type": "WebSite",
      "name": "EVolution UTV",
      "url": "https://evolutionutv.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "EVolution Utility Task Vehicles"
    }
  };

  const faqData = [
    {
      question: "What is an Evolution Utility Task Vehicle (UTV)?",
      answer: "An Evolution UTV is a fully electric utility vehicle designed for work and utility applications. These vehicles feature box beds or flat beds for hauling cargo, equipment, and materials, perfect for farms, ranches, businesses, and property maintenance."
    },
    {
      question: "Are Evolution UTVs street-legal?",
      answer: "Most Evolution UTVs can be equipped with all required safety features to be street-legal in areas where the posted speed limit is 45mph or lower, including headlights, taillights, turn signals, mirrors, seat belts, and VIN numbers."
    },
    {
      question: "How far can I drive on a full charge?",
      answer: "Depending on your battery pack and cargo load, Evolution UTVs often offer a range between 25 to 75 miles per charge. Range varies based on model, battery type, terrain, load weight, and driving conditions."
    },
    {
      question: "How long does it take to charge an Evolution UTV?",
      answer: "Charging typically takes about 6-8 hours using a standard household outlet. Some models feature smart chargers for faster and more reliable charging with automatic shutoff when complete."
    },
    {
      question: "What sets Evolution UTVs apart from competitors?",
      answer: "Key features include standard lithium-ion batteries, utility-focused box or flat bed designs, powerful hauling capacity, advanced technology like digital dashboards and Bluetooth connectivity, extensive customization options, and zero-emission operation."
    },
    {
      question: "Can I customize my Evolution UTV?",
      answer: "Yes! Customization options include paint colors, bed configurations (box bed or flat bed), wheel types, cargo accessories, work lights, towing hitches, and technology upgrades."
    },
    {
      question: "What terrains can Evolution UTVs handle?",
      answer: "Standard models are ideal for paved roads and flat terrain. However, Evolution offers lifted models with off-road tires and enhanced suspension for rough terrain, hills, farms, and outdoor work environments."
    },
    {
      question: "Are Evolution UTVs reliable?",
      answer: "Evolution UTVs are recognized for their reliability and durability, featuring high-quality materials, robust cargo beds, advanced safety measures, and thorough quality control during manufacturing."
    },
    {
      question: "What kind of maintenance do Evolution UTVs require?",
      answer: "Maintenance is minimal compared to gas-powered UTVs. Key tasks include battery care, brake checks, regular cleaning, tire maintenance, bed inspection, and occasional software updates for digital controls."
    },
    {
      question: "Are Evolution UTVs environmentally friendly?",
      answer: "Yes—Evolution UTVs are zero-emissions vehicles that produce no exhaust pollution. They're a preferred choice for eco-conscious farms, ranches, businesses, and work operations."
    },
    {
      question: "What safety features do Evolution UTVs offer?",
      answer: "Safety features include seat belts, hydraulic disc brakes, DOT-approved windshields, LED lighting systems, work lights, turn signals, mirrors, roll bars, and VIN identification numbers."
    },
    {
      question: "Is there a warranty for Evolution UTVs?",
      answer: "Evolution UTVs come with comprehensive multi-year warranties covering the frame, cargo bed, batteries, electronics, and major components. Warranty terms vary by model and dealer location."
    },
    {
      question: "Can I transfer my Evolution UTV warranty to a new owner?",
      answer: "Evolution UTV warranties are typically non-transferable to maintain quality control and customer service standards. Contact your dealer for specific warranty policy details."
    },
    {
      question: "How do I contact Evolution UTV customer service?",
      answer: "Customer support is available via phone at 1-844-844-6638, email at info@evolutionutv.com, and through our website contact form. Support hours are Monday-Friday 8AM-8PM EST."
    },
    {
      question: "Are Evolution UTVs suitable for farm and ranch work?",
      answer: "Yes, Evolution UTVs are specifically designed for utility work with box beds and flat beds. They're perfect for farms, ranches, property maintenance, and hauling equipment and materials."
    },
    {
      question: "Do Evolution UTVs have modern technology inside?",
      answer: "Features like digital dashboards, Bluetooth connectivity, USB charging ports, and smartphone integration come standard on most models for enhanced utility operations."
    },
    {
      question: "What is the cargo capacity of Evolution UTVs?",
      answer: "Cargo capacity varies by model, with bed options ranging from compact box beds to large flat beds capable of hauling equipment, materials, supplies, and tools for your work needs."
    },
    {
      question: "Can I upgrade the battery?",
      answer: "Battery upgrades are available for extended range and enhanced performance. Contact your authorized dealer for compatible upgrade options and professional installation."
    },
    {
      question: "Are Evolution UTVs quiet during operation?",
      answer: "Yes, electric motors operate very quietly, making Evolution UTVs ideal for noise-sensitive work environments and operations near residential areas."
    },
    {
      question: "Where can I buy Evolution UTVs?",
      answer: "Purchase through our network of authorized dealers across all 50 states or explore options online. Use our dealer locator to find the nearest certified dealer."
    },
    {
      question: "Are financing options available?",
      answer: "Many authorized dealers offer financing options with terms typically ranging from 12-60 months. Contact your local dealer for specific financing programs and rates."
    },
    {
      question: "Do Evolution UTVs have good resale value?",
      answer: "Evolution UTVs consistently maintain strong resale value in the market due to their quality construction, utility capabilities, reliability, and growing demand for electric utility vehicles."
    },
    {
      question: "Can Evolution UTVs be driven at night?",
      answer: "Yes, all models come equipped with standard LED headlights, work lights, taillights, turn signals, and reflectors for safe nighttime work operations."
    },
    {
      question: "How do I find the manufacturing year of my UTV?",
      answer: "The manufacturing year can be found using the vehicle identification number (VIN) located on the frame. Your dealer can help decode the VIN for specific information."
    },
    {
      question: "How do I obtain an owner's manual?",
      answer: "Owner's manuals are provided with new vehicles and are available for download from our website or by contacting customer service with your model and serial number."
    },
    {
      question: "What color options are available?",
      answer: "Evolution offers a wide selection of paint colors including standard and premium options. Custom colors may be available through special order programs."
    },
    {
      question: "What wheel and tire options do you offer?",
      answer: "Choose from various wheel styles including standard, premium, and off-road options. Tire choices include street, all-terrain, and specialized golf course tires."
    },
    {
      question: "Are there lifted/off-road Evolution UTV models?",
      answer: "Yes, Evolution offers lifted models with enhanced ground clearance, off-road tires, and reinforced suspension systems for rough terrain and outdoor work operations."
    },
    {
      question: "Can Evolution UTVs tow or haul cargo?",
      answer: "Yes, all models are equipped with cargo beds and towing capabilities. Check specific model specifications for towing capacity, payload limits, and cargo bed dimensions."
    },
    {
      question: "Are Evolution UTVs suitable for resort and campus use?",
      answer: "Definitely—their quiet operation, zero emissions, utility cargo beds, and versatility make them popular for resorts, campuses, events, businesses, and institutional maintenance work."
    },
    {
      question: "Do Evolution UTVs come with entertainment systems?",
      answer: "Standard Bluetooth audio systems and speakers are available on most models. Upgraded sound systems and entertainment packages are offered as options."
    },
    {
      question: "How do I install accessories?",
      answer: "Accessories should be professionally installed by authorized dealers to ensure proper fit, function, and warranty compliance. DIY installation may void warranties."
    },
    {
      question: "What are the main models available?",
      answer: "Evolution offers various UTV model lines including utility models with box beds, flat bed configurations, and different cargo capacities designed for specific work applications."
    },
    {
      question: "How do I register my Evolution UTV?",
      answer: "Registration requirements vary by state and local jurisdiction. Your dealer can provide guidance on registration processes and requirements for your area."
    },
    {
      question: "Is roadside assistance included?",
      answer: "Roadside assistance availability varies by dealer and warranty package. Contact your local dealer or check your warranty terms for specific coverage details."
    },
    {
      question: "Can I buy spare parts for Evolution NEVs?",
      answer: "Genuine spare parts are available through authorized dealers and suppliers. Using genuine parts ensures compatibility, safety, and warranty compliance."
    },
    {
      question: "Are there any common maintenance issues with Evolution UTVs?",
      answer: "Evolution UTVs are generally very reliable. Common maintenance items include brake adjustments, battery maintenance, bed inspection, and software updates, all easily addressed by authorized dealers."
    },
    {
      question: "How do I troubleshoot electrical problems?",
      answer: "Basic troubleshooting guides are provided in your owner's manual. For complex electrical issues, contact an authorized dealer for professional diagnosis and repair."
    },
    {
      question: "What if I want to sell my Evolution UTV?",
      answer: "Evolution UTVs maintain strong resale value. Your dealer may offer trade-in programs, or you can sell privately. Maintain service records to maximize resale value."
    },
    {
      question: "Can Evolution UTVs be personalized with company branding?",
      answer: "Yes, many models can be customized for fleet use with company logos, colors, and branding. Contact dealers about commercial and fleet customization programs."
    },
    {
      question: "Are Evolution UTVs eligible for tax incentives?",
      answer: "Electric utility vehicles may qualify for federal, state, or local tax incentives and rebates. Check with your tax advisor and local authorities for current incentive programs."
    },
    {
      question: "Do Evolution UTVs come with GPS navigation?",
      answer: "GPS navigation systems are available on select models as standard or optional equipment. Smartphone integration also provides navigation capabilities for work operations."
    },
    {
      question: "Is insurance required for Evolution UTVs?",
      answer: "Insurance requirements vary by jurisdiction and intended use. Check with local authorities and insurance providers for specific requirements in your area."
    },
    {
      question: "Can I use my Evolution UTV in winter?",
      answer: "Yes, with proper maintenance and battery care, Evolution UTVs can operate in winter conditions. Cold weather may reduce range, so plan accordingly for work operations."
    },
    {
      question: "Are manuals available in other languages?",
      answer: "Contact customer service for information about multilingual manuals and support resources. Some documentation may be available in Spanish and other languages."
    },
    {
      question: "What is the warranty on the battery?",
      answer: "Battery warranties are typically multi-year coverage that varies by model and battery type. Lithium-ion batteries generally have longer warranty coverage than lead-acid."
    },
    {
      question: "What financing terms are offered?",
      answer: "Typical financing terms range from 12-60 months with competitive rates. Down payment requirements and terms vary by dealer, credit qualification, and loan amount."
    },
    {
      question: "Can I test drive an Evolution UTV?",
      answer: "Most authorized dealers offer test drives to help you experience the vehicle's performance, cargo capacity, utility features, and comfort before purchasing. Contact your local dealer to schedule."
    },
    {
      question: "Where can I learn about new releases and updates?",
      answer: "Stay updated through our website news section, dealer communications, and social media channels for information about new models, features, and company updates."
    },
    {
      question: "What maintenance schedule should I follow?",
      answer: "A recommended maintenance schedule is provided in your owner's manual, typically including monthly inspections, seasonal service, and annual professional maintenance."
    }
  ];

  return (
    <>
      <SEOHead 
        title="Frequently Asked Questions - EVolution UTV"
        description="Comprehensive FAQ about Evolution Utility Task Vehicles including range, charging, maintenance, safety, cargo capacity, customization, and dealer information."
        canonical="/faq"
        keywords="Evolution UTV FAQ, electric utility vehicle questions, UTV maintenance, UTV charging, utility task vehicle answers, cargo bed vehicles"
        structuredData={structuredData}
      />
      
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-ev-dark mb-4">Frequently Asked Questions</h1>
              <p className="text-xl text-gray-600">
                Get answers to common questions about Evolution Utility Task Vehicles, including performance, cargo capacity, maintenance, safety, and purchasing information.
              </p>
            </div>

            <div className="mb-8">
              <div className="bg-ev-light p-6 rounded-lg mb-8">
                <h2 className="text-2xl font-semibold text-ev-dark mb-4">Quick Navigation</h2>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <h3 className="font-semibold text-ev-blue mb-2">Vehicle Basics</h3>
                    <ul className="space-y-1 text-gray-700">
                      <li>• What is an Evolution UTV?</li>
                      <li>• Street legal requirements</li>
                      <li>• Range and charging</li>
                      <li>• Safety features</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ev-blue mb-2">Ownership</h3>
                    <ul className="space-y-1 text-gray-700">
                      <li>• Cargo capacity</li>
                      <li>• Maintenance requirements</li>
                      <li>• Warranty coverage</li>
                      <li>• Registration process</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ev-blue mb-2">Purchase & Support</h3>
                    <ul className="space-y-1 text-gray-700">
                      <li>• Where to buy</li>
                      <li>• Financing options</li>
                      <li>• Customization choices</li>
                      <li>• Customer service</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Accordion type="single" collapsible className="w-full">
                {faqData.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left hover:text-ev-blue">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <div className="bg-ev-light p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-ev-dark mb-4">Still Have Questions?</h3>
              <p className="text-gray-700 mb-4">
                Can't find the answer you're looking for? Our customer service team is here to help.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center">
                  <h4 className="font-semibold text-ev-dark mb-2">Phone Support</h4>
                  <p className="text-ev-blue font-semibold">1-844-844-6638</p>
                  <p className="text-sm text-gray-600">Mon-Fri 8AM-8PM EST</p>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-ev-dark mb-2">Email Support</h4>
                  <p className="text-ev-blue font-semibold">info@evolutionutv.com</p>
                  <p className="text-sm text-gray-600">24/7 Response</p>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-ev-dark mb-2">Find a Dealer</h4>
                  <a href="/dealerships" className="text-ev-blue hover:text-ev-orange font-semibold">
                    Locate Dealers
                  </a>
                  <p className="text-sm text-gray-600">Nationwide Network</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}