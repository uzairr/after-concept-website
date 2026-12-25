import React from 'react';

export default function ContactSection() {
  const CLIENT_LOGOS = [
    {
      name: 'Samui Luxury Boats',
      svg: <div className="flex items-center gap-2 justify-center w-full h-full"><img src="/images/samui-logo.png" alt="Samui Logo" className="h-6 w-auto object-contain" /><span className="font-bold text-xs whitespace-nowrap">Samui Luxury Boats</span></div>
    },
    {
      name: 'MBC',
      svg: <div className="flex items-center justify-center w-full h-full"><img src="/images/mbc-logo.png" alt="MBC" className="h-8 w-auto object-contain" /></div>
    },
    {
      name: 'Kindred Mortgage Group',
      svg: <div className="flex items-center justify-center w-full h-full"><img src="/images/kindred-logo.png" alt="Kindred" className="h-7 w-auto object-contain" /></div>
    },
    {
      name: 'LandDesign',
      svg: <div className="flex items-center justify-center w-full h-full"><img src="/images/landdesign-logo.png" alt="LandDesign" className="h-8 w-auto object-contain" /></div>
    },
    {
      name: 'Lake Effect',
      svg: <div className="flex items-center justify-center w-full h-full"><img src="/images/lake-effect-logo.png" alt="Furniture and Mattress" className="h-8 w-auto object-contain" /></div>
    },
    {
      name: '2U',
      svg: <div className="flex items-center justify-center w-full h-full"><img src="/images/two-u-logo.png" alt="CARION" className="h-7 w-auto object-contain" /></div>
    }
  ];

  return (
    <section id="contact" className="ac-section w-full bg-slate-50 border-t border-slate-200 flex flex-col font-sans scroll-mt-20">
      <div className="ac-container flex flex-col lg:flex-row gap-12 lg:gap-16 items-start justify-between">
        
        {/* Left Column */}
        <div className="w-full lg:w-[48%] flex flex-col justify-between">
          <div>
            <h2 className="ac-h2 text-slate-900 mb-8 max-w-[520px]">
              From Introduction to Proposal in Days
            </h2>
            
            <div className="flex flex-col gap-6 border-l-2 border-slate-200 pl-5 sm:pl-6">
              <div>
                <h3 className="text-[#0a76db] font-bold text-[17px] sm:text-lg tracking-tight mb-1">Discovery Call</h3>
                <p className="text-slate-600 text-[15px] leading-relaxed max-w-[520px]">Our sales team reviews your message and asks for a discovery call to gather more information.</p>
              </div>
              <div>
                <h3 className="text-[#0a76db] font-bold text-[17px] sm:text-lg tracking-tight mb-1">Expert Input</h3>
                <p className="text-slate-600 text-[15px] leading-relaxed max-w-[520px]">Our veterans go through your requirements to provide their take, backed by decades of experience.</p>
              </div>
              <div>
                <h3 className="text-[#0a76db] font-bold text-[17px] sm:text-lg tracking-tight mb-1">Proposal</h3>
                <p className="text-slate-600 text-[15px] leading-relaxed max-w-[520px]">We provide a proposal specific to what you&apos;re building, for you to review at your own pace.</p>
              </div>
            </div>
          </div>

          <div className="mt-10 lg:mt-12">
            <p className="text-[13px] text-slate-500 mb-3 font-medium">Trusted by top platforms for our transformative solutions and exceptional results:</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {CLIENT_LOGOS.map((logo, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-lg h-[52px] sm:h-[56px] flex items-center justify-center px-3 py-2 hover:border-slate-300 hover:shadow-sm transition-all">
                  {logo.svg}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="w-full lg:w-[48%] xl:w-[45%] flex flex-col justify-center">
          <div className="bg-white rounded-2xl shadow-[0_24px_48px_-24px_rgba(15,23,42,0.25)] p-6 sm:p-8 lg:p-10 border border-slate-200">
            <h3 className="text-[1.375rem] sm:text-2xl font-bold tracking-tight text-slate-900 mb-6">
              How Can We Help <span className="text-[#0a76db]">You Build?</span>
            </h3>
            
            <form className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <input type="text" placeholder="Full name *" className="w-full sm:flex-1 h-11 border border-slate-300 rounded-lg px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0a76db] focus:ring-2 focus:ring-[#0a76db]/20 transition-colors" />
                <input type="email" placeholder="Work email *" className="w-full sm:flex-1 h-11 border border-slate-300 rounded-lg px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0a76db] focus:ring-2 focus:ring-[#0a76db]/20 transition-colors" />
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="w-full sm:flex-1 flex h-11 border border-slate-300 rounded-lg overflow-hidden focus-within:border-[#0a76db] focus-within:ring-2 focus-within:ring-[#0a76db]/20 transition-colors">
                  <div className="bg-slate-50 border-r border-slate-300 px-3 text-[13px] text-slate-600 flex items-center">
                    <span className="mr-1">PK</span> +92
                  </div>
                  <input type="tel" placeholder="Phone number *" className="w-full sm:flex-1 min-w-0 px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:outline-none" />
                </div>
                <select className="w-full sm:flex-1 h-11 border border-slate-300 rounded-lg px-3 text-[14px] text-slate-500 focus:outline-none focus:border-[#0a76db] focus:ring-2 focus:ring-[#0a76db]/20 bg-white transition-colors" defaultValue="">
                  <option value="" disabled hidden>Select a service *</option>
                  <optgroup label="Development & QA">
                    <option value="ux_product_design">UX, Product and Design</option>
                    <option value="backend_development">Backend Development Services</option>
                    <option value="frontend_development">Frontend Development Services</option>
                    <option value="custom_software">Custom Software Development</option>
                    <option value="qa_software_testing">QA and Software Testing</option>
                    <option value="saas_development">SAAS Development Services</option>
                    <option value="mvp_startups">MVP for Startups</option>
                    <option value="prototype_mvp">Prototype to MVP</option>
                    <option value="software_consulting">Software Consulting Services</option>
                    <option value="salesforce_consulting">Salesforce Consulting</option>
                    <option value="enterprise_software">Enterprise Software Development</option>
                    <option value="web_scraping">Web Scraping Services</option>
                    <option value="poc_development">PoC Development</option>
                    <option value="odoo_erp">Odoo ERP Solutions</option>
                    <option value="databricks">Databricks Services</option>
                    <option value="accessibility">Accessibility Services</option>
                  </optgroup>
                  <optgroup label="Engagement Models">
                    <option value="team_augmentation">Team Augmentation</option>
                    <option value="dedicated_teams">Dedicated Teams</option>
                    <option value="project_outsourcing">Project Outsourcing</option>
                  </optgroup>
                  <optgroup label="IT Operations">
                    <option value="devops">DevOps Solutions</option>
                    <option value="infrastructure">Infrastructure Design</option>
                    <option value="cyber_security">Cyber Security</option>
                    <option value="technical_support">Technical Support</option>
                  </optgroup>
                  <optgroup label="Mobility & Apps">
                    <option value="android_app">Android App Development</option>
                    <option value="ios_app">iOS App Development</option>
                    <option value="web_app">Web App Development</option>
                    <option value="mobile_app">Mobile App Development</option>
                  </optgroup>
                </select>
              </div>

              <select className="w-full h-11 border border-slate-300 rounded-lg px-3 text-[14px] text-slate-500 focus:outline-none focus:border-[#0a76db] focus:ring-2 focus:ring-[#0a76db]/20 bg-white transition-colors" defaultValue="">
                  <option value="" disabled hidden>What is your budget? *</option>
                  <option value="1">Less than USD 50,000</option>
                  <option value="2">USD 50,000 - USD 100,000</option>
                  <option value="3">USD 100,000 - USD 200,000</option>
                  <option value="4">USD 200,000 - USD 500,000</option>
                  <option value="5">Above USD 500,000</option>
              </select>

              <textarea rows={4} placeholder="Tell us about your project *" className="w-full border border-slate-300 rounded-lg px-3.5 py-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0a76db] focus:ring-2 focus:ring-[#0a76db]/20 resize-none transition-colors"></textarea>

              <div className="flex items-center gap-2 mt-0.5">
                <input type="checkbox" id="nda" className="w-4 h-4 rounded border-slate-300 accent-[#0a76db] text-[#0a76db] focus:ring-[#0a76db]" />
                <label htmlFor="nda" className="text-[13px] text-slate-600 flex items-center gap-1 cursor-pointer">
                  Request NDA
                  <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </label>
              </div>

              <button type="button" className="w-full h-12 bg-[#0a76db] hover:bg-[#085ab3] text-white font-semibold text-[15px] rounded-lg shadow-[0_8px_20px_-10px_rgba(10,118,219,0.7)] transition-colors mt-2">
                Book a Free Discovery Call
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
