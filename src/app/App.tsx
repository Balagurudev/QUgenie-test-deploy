import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import svgPaths from "../imports/svg-fkvg6xd5th";
import imgDesktop12 from "../assets/90114e89c7eb09429b2551a7bd8bdfdedddfaf07.png";
import imgImage6 from "../assets/f8d662e57fe6d0b33d69ae34270c33454495aff7.png";
import imgImage2 from "../assets/58045e4ac9a8c601f93e5434ccab15299421c962.png";
import imgFrame1 from "../assets/5c904c09f3f607a7db35fab9bca621893e7ca6b1.png";
import imgFrame2 from "../assets/9041ce5cb1ca3e510f4cfccd43fb4e09290dfc8f.png";
import imgFrame3 from "../assets/8c0e08e1bdfec81e7868de8d23d4c23a6f1ab514.png";
import imgFrame4 from "../assets/ea704c2933abe54013cfbbb25cf752fbf9a97143.png";
import imgFrame5 from "../assets/5e7bedc04c9767572943bddf91b1a91f861dd467.png";

function Desktop1() {
  return (
    <div className="h-[1911.087px] relative w-[1440px]" data-name="Desktop - 12">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute h-full left-[-42.63%] max-w-none top-[-0.13%] w-[186.63%]" src={imgDesktop12} />
        </div>
        <div className="absolute bg-[rgba(0,0,0,0.62)] inset-0" />
      </div>
    </div>
  );
}

function HeadingAndSupportingText() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div ref={ref} className="content-stretch flex flex-col font-['Neue_Montreal:Regular',sans-serif] gap-[24px] items-center justify-center not-italic relative shrink-0 text-center w-full" data-name="Heading and supporting text">
      <motion.p 
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="leading-[90px] relative shrink-0 text-[72px] text-white w-full"
      >Rule Your Entire Enterprise. From One Sovereign Core.</motion.p>
      <motion.p 
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="leading-[30px] relative shrink-0 text-[#fcfcfd] text-[20px] w-full"
      >
        {`QuGenie is the world's first agentic ERP. It doesn't just store your data; it manages your business automating HR, Finance, and Operations while you focus on the throne.`}
      </motion.p>
    </div>
  );
}

function Actions() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
      className="content-stretch flex gap-[12px] items-start relative shrink-0" 
      data-name="Actions"
    >
      <motion.div 
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="bg-white relative rounded-[8px] shrink-0 cursor-pointer" 
        data-name="Button"
      >
        <div className="content-stretch flex gap-[12px] items-center justify-center overflow-clip px-[28px] py-[16px] relative rounded-[inherit]">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[28px] not-italic relative shrink-0 text-[#344054] text-[18px] whitespace-nowrap">Read more</p>
        </div>
        <div aria-hidden="true" className="absolute border border-[#d0d5dd] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)]" />
      </motion.div>
      <motion.div 
        whileHover={{ scale: 1.05, y: -2, boxShadow: "0px 8px 16px rgba(0, 64, 193, 0.3)" }}
        whileTap={{ scale: 0.98 }}
        className="bg-[#0040c1] relative rounded-[8px] shrink-0 cursor-pointer" 
        data-name="Button"
      >
        <div className="content-stretch flex gap-[12px] items-center justify-center overflow-clip px-[28px] py-[16px] relative rounded-[inherit]">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[28px] not-italic relative shrink-0 text-[18px] text-white whitespace-nowrap">Sign up</p>
        </div>
        <div aria-hidden="true" className="absolute border border-[#0040c1] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)]" />
      </motion.div>
    </motion.div>
  );
}

function Content() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[48px] items-center justify-center left-[246px] top-[344px] w-[947px]" data-name="Content">
      <HeadingAndSupportingText />
      <Actions />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative shrink-0" data-name="Button">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#eaecf0] text-[16px] text-left whitespace-nowrap">Programs</p>
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="chevron-down">
        <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Icon">
          <div className="absolute inset-[-16.67%_-8.33%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 6.66667">
              <path d={svgPaths.p1b1fa300} id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function TextAndBadge() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Text and badge">
      <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[16px] text-left text-white w-[322px]">{`Artificial Intelligence & Machine Learning `}</p>
    </div>
  );
}

function TextAndSupportingText() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text and supporting text">
      <TextAndBadge />
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[320px]" data-name="Content">
      <TextAndSupportingText />
    </div>
  );
}

function NavMenuItem() {
  return (
    <motion.div 
      whileHover={{ backgroundColor: "rgba(255,255,255,0.05)", x: 4 }}
      transition={{ duration: 0.2 }}
      className="relative rounded-[8px] shrink-0 w-full cursor-pointer" 
      data-name="_Nav menu item"
    >
      <div className="content-stretch flex gap-[16px] items-start p-[12px] relative w-full">
        <Content3 />
      </div>
    </motion.div>
  );
}

function TextAndBadge1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Text and badge">
      <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[16px] text-left text-white whitespace-nowrap">{` Full Stack Development`}</p>
    </div>
  );
}

function TextAndSupportingText1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text and supporting text">
      <TextAndBadge1 />
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Content">
      <TextAndSupportingText1 />
    </div>
  );
}

function NavMenuItem1() {
  return (
    <motion.div 
      whileHover={{ backgroundColor: "rgba(255,255,255,0.05)", x: 4 }}
      transition={{ duration: 0.2 }}
      className="relative rounded-[8px] shrink-0 w-full cursor-pointer" 
      data-name="_Nav menu item"
    >
      <div className="content-stretch flex gap-[16px] items-start p-[12px] relative w-full">
        <Content4 />
      </div>
    </motion.div>
  );
}

function TextAndBadge2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Text and badge">
      <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[16px] text-left text-white whitespace-nowrap">{`Digital Marketing Specialist `}</p>
    </div>
  );
}

function TextAndSupportingText2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text and supporting text">
      <TextAndBadge2 />
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Content">
      <TextAndSupportingText2 />
    </div>
  );
}

function NavMenuItem2() {
  return (
    <motion.div 
      whileHover={{ backgroundColor: "rgba(255,255,255,0.05)", x: 4 }}
      transition={{ duration: 0.2 }}
      className="relative rounded-[8px] shrink-0 w-full cursor-pointer" 
      data-name="_Nav menu item"
    >
      <div className="content-stretch flex gap-[16px] items-start p-[12px] relative w-full">
        <Content5 />
      </div>
    </motion.div>
  );
}

function TextAndBadge3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Text and badge">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[16px] text-left text-white whitespace-nowrap">Robotics</p>
    </div>
  );
}

function TextAndSupportingText3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text and supporting text">
      <TextAndBadge3 />
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Content">
      <TextAndSupportingText3 />
    </div>
  );
}

function NavMenuItem3() {
  return (
    <motion.div 
      whileHover={{ backgroundColor: "rgba(255,255,255,0.05)", x: 4 }}
      transition={{ duration: 0.2 }}
      className="relative rounded-[8px] shrink-0 w-full cursor-pointer" 
      data-name="_Nav menu item"
    >
      <div className="content-stretch flex gap-[16px] items-start p-[12px] relative w-full">
        <Content6 />
      </div>
    </motion.div>
  );
}

function TextAndBadge4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Text and badge">
      <p className="font-['Inter:Semi_Bold','Noto_Sans:SemiBold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[16px] text-left text-white whitespace-nowrap">{`Data Scientist `}</p>
    </div>
  );
}

function TextAndSupportingText4() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Text and supporting text">
      <TextAndBadge4 />
    </div>
  );
}

function Content7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Content">
      <TextAndSupportingText4 />
    </div>
  );
}

function NavMenuItem4() {
  return (
    <motion.div 
      whileHover={{ backgroundColor: "rgba(255,255,255,0.05)", x: 4 }}
      transition={{ duration: 0.2 }}
      className="relative rounded-[8px] shrink-0 w-full cursor-pointer" 
      data-name="_Nav menu item"
    >
      <div className="content-stretch flex gap-[16px] items-start p-[12px] relative w-full">
        <Content7 />
      </div>
    </motion.div>
  );
}

function Content2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[4px] items-start p-[12px] relative w-full">
        <NavMenuItem />
        <NavMenuItem1 />
        <NavMenuItem2 />
        <NavMenuItem3 />
        <NavMenuItem4 />
      </div>
    </div>
  );
}

function Menu() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="-translate-x-1/2 absolute bg-[#080411] content-stretch flex flex-col items-start left-[calc(50%+37.5px)] rounded-[12px] top-[39px] w-[368px]" 
      data-name="Menu"
    >
      <div aria-hidden="true" className="absolute border border-[#d6bbfb] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_12px_16px_0px_rgba(16,24,40,0.08),0px_4px_6px_0px_rgba(16,24,40,0.03)]" />
      <Content2 />
    </motion.div>
  );
}

function DropdownHeaderNavigationTrigger() {
  return (
    <button className="content-stretch cursor-pointer flex flex-col items-center pb-[3px] pt-[4px] relative shrink-0" data-name="_Dropdown header navigation trigger">
      <Button />
      <Menu />
    </button>
  );
}

function Navigation() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-name="Navigation">
      <motion.div 
        whileHover={{ scale: 1.05 }}
        className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative shrink-0 cursor-pointer" 
        data-name="Button"
      >
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#eaecf0] text-[16px] whitespace-nowrap">Home</p>
      </motion.div>
      <DropdownHeaderNavigationTrigger />
      <motion.div 
        whileHover={{ scale: 1.05 }}
        className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative shrink-0 cursor-pointer" 
        data-name="Button"
      >
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#eaecf0] text-[16px] whitespace-nowrap">Contact Us</p>
      </motion.div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[478px] h-[31px] items-center min-h-px min-w-px relative" data-name="Content">
      <div className="absolute content-stretch flex gap-[40px] items-center left-0 overflow-clip top-0" data-name="Content">
        <Navigation />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="relative shrink-0 size-[61px]" 
        data-name="image 6"
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6} />
      </motion.div>
      <Content1 />
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="content-stretch flex gap-[12px] items-center relative shrink-0" 
        data-name="_Navigation actions"
      >
        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[18px] py-[10px] relative rounded-[8px] shrink-0 cursor-pointer" 
          data-name="Button"
        >
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[#eaecf0] text-[16px] whitespace-nowrap">Log in</p>
        </motion.div>
        <motion.div 
          whileHover={{ scale: 1.05, boxShadow: "0px 8px 16px rgba(0, 64, 193, 0.3)" }}
          whileTap={{ scale: 0.98 }}
          className="bg-[#0040c1] relative rounded-[8px] shrink-0 cursor-pointer" 
          data-name="Button"
        >
          <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[18px] py-[10px] relative rounded-[inherit]">
            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Sign up</p>
          </div>
          <div aria-hidden="true" className="absolute border border-[#0040c1] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)]" />
        </motion.div>
      </motion.div>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute content-stretch flex flex-col items-center justify-center left-[56px] top-[23px] w-[1280px]" data-name="Header">
      <Container1 />
    </div>
  );
}

function Container() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.2)] content-stretch flex flex-col gap-[32px] h-[1024px] items-center justify-center left-0 overflow-clip top-0 w-[1440px]" data-name="Container">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-180">
          <Desktop1 />
        </div>
      </div>
      <div className="bg-black flex-[1_0_0] min-h-px min-w-px w-full" data-name="Rectangle" />
      <Content />
      <Header />
    </div>
  );
}

function Frame20() {
  return (
    <div className="h-[1024px] relative shrink-0 w-[1440px]">
      <Container />
    </div>
  );
}

function Frame2() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, x: -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative self-stretch shrink-0 w-[457px]" 
      data-name="Frame"
    >
      <div className="content-stretch flex flex-col items-start justify-between py-[20px] relative size-full">
        <div className="absolute h-[1057px] left-[-828px] top-[-128px] w-[2114px]" data-name="image 2">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage2} />
            <div className="absolute bg-[rgba(0,0,0,0.42)] inset-0" />
          </div>
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col font-['Neue_Montreal:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[48px] text-white w-[457px]"
        >
          <p className="leading-[60px]">Built for Efficiency: The Fastest Path to Business Clarity</p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col font-['Neue_Montreal:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-white w-[457px]"
        >
          <p className="leading-[30px]">{`Growing MSMEs need results now. QuGenie meets that demand with pre-built modules, a shared data core, and a deployment model that fits your infrastructure `}</p>
        </motion.div>
      </div>
    </motion.div>
  );
}

function Frame3() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
      className="h-[672px] relative rounded-[20px] shrink-0 w-[518px]"
    >
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame1} />
    </motion.div>
  );
}

function Frame1() {
  return (
    <div className="bg-[#f9f9fb] content-stretch flex gap-[45px] items-start overflow-clip px-[50px] py-[30px] relative rounded-[20px] shrink-0 w-[1120px]" data-name="Frame">
      <Frame2 />
      <Frame3 />
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Frame">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[80px] py-[64px] relative w-full">
          <Frame1 />
        </div>
      </div>
    </div>
  );
}

function AboutUs() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative shrink-0 w-[1440px]" data-name="About Us">
      <Frame />
    </div>
  );
}

function Frame6() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, x: 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[492px]" 
      data-name="Frame"
    >
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-col font-['Neue_Montreal:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[16px] w-[492px]"
      >
        <p className="leading-[24px]">Choose where you need to start: HR, Sales, CRM, or Finance. Every module connects to a single shared database for total visibility.</p>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        whileHover={{ scale: 1.05, boxShadow: "0px 8px 16px rgba(0, 64, 193, 0.3)" }}
        whileTap={{ scale: 0.98 }}
        className="bg-[#0040c1] relative rounded-[8px] shrink-0 cursor-pointer" 
        data-name="Button"
      >
        <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[18px] py-[10px] relative rounded-[inherit]">
          <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Sign up</p>
        </div>
        <div aria-hidden="true" className="absolute border border-[#0040c1] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)]" />
      </motion.div>
    </motion.div>
  );
}

function Frame5() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[1120px]" data-name="Frame">
      <motion.div 
        ref={ref}
        initial={{ opacity: 0, x: -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col font-['Neue_Montreal:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0d0d0d] text-[48px] w-[604px]"
      >
        <p className="leading-[60px]">Solutions Across the Full Business Lifecycle</p>
      </motion.div>
      <Frame6 />
    </div>
  );
}

// Stacking card component
interface StackingCardProps {
  index: number;
  title: string;
  description: string;
  image: string;
  link?: string;
}

function StackingCard({ index, title, description, image }: StackingCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  // Scale down as the card moves up
  const scale = useTransform(
    scrollYProgress,
    [0, 0.3, 0.65, 1],
    [0.95, 1, 1 - index * 0.05, 1 - index * 0.05]
  );

  // Reduce opacity slightly for cards being covered
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.65, 1],
    [0.8, 1, 1, 0.8]
  );

  // Add brightness reduction for cards underneath
  const brightness = useTransform(
    scrollYProgress,
    [0, 0.3, 0.65, 1],
    [1, 1, 0.9, 0.8]
  );

  return (
    <div 
      ref={cardRef}
      className="relative w-full h-[600px]"
    >
      <motion.div
        style={{
          scale,
          opacity,
          filter: brightness.get() !== undefined ? `brightness(${brightness})` : undefined,
          top: `${index * 40}px`,
          zIndex: index,
        }}
        className="sticky bg-white rounded-[20px] shadow-[0px_4px_20px_rgba(0,0,0,0.1)] p-8 border border-[#e5e5e5]"
      >
        <div className="flex gap-[32px] items-center w-full" data-name="Frame">
          
          {index % 2 === 0 ? (
            <>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="h-[400px] relative rounded-[12px] shrink-0 w-[352px] overflow-hidden"
              >
                <img alt={title} className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={image} />
              </motion.div>
              <div className="flex flex-col gap-[20px] items-start justify-center flex-1">
                <div className="flex flex-col font-['Neue_Montreal:Medium',sans-serif] justify-center not-italic text-[#0d0d0d] text-[32px] text-left">
                  <p className="leading-[40px]">{title}</p>
                </div>
                <div className="flex flex-col font-['Neue_Montreal:Regular',sans-serif] justify-center not-italic text-[#808080] text-[18px] text-left">
                  <p className="leading-[28px]">{description}</p>
                </div>
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex gap-[8px] items-center justify-center overflow-clip cursor-pointer mt-4" 
                  data-name="Button"
                >
                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic text-[#0040c1] text-[16px] whitespace-nowrap">Know more</p>
                  <div className="overflow-clip relative shrink-0 size-[20px]" data-name="arrow-right">
                    <div className="absolute inset-[20.83%]" data-name="Icon">
                      <div className="absolute inset-[-7.14%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                          <path d={svgPaths.p19aed710} id="Icon" stroke="var(--stroke-0, #0040C1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col gap-[20px] items-start justify-center flex-1">
                <div className="flex flex-col font-['Neue_Montreal:Medium',sans-serif] justify-center not-italic text-[#0d0d0d] text-[32px] text-left">
                  <p className="leading-[40px]">{title}</p>
                </div>
                <div className="flex flex-col font-['Neue_Montreal:Regular',sans-serif] justify-center not-italic text-[#808080] text-[18px] text-left">
                  <p className="leading-[28px]">{description}</p>
                </div>
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex gap-[8px] items-center justify-center overflow-clip cursor-pointer mt-4" 
                  data-name="Button"
                >
                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] not-italic text-[#0040c1] text-[16px] whitespace-nowrap">Know more</p>
                  <div className="overflow-clip relative shrink-0 size-[20px]" data-name="arrow-right">
                    <div className="absolute inset-[20.83%]" data-name="Icon">
                      <div className="absolute inset-[-7.14%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                          <path d={svgPaths.p19aed710} id="Icon" stroke="var(--stroke-0, #0040C1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="h-[400px] relative rounded-[12px] shrink-0 w-[352px] overflow-hidden"
              >
                <img alt={title} className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={image} />
              </motion.div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function Frame7() {
  const services = [
    {
      title: "HRMS",
      description: "Hire, onboard, manage leaves, run payroll, and track employee performance — all from a single HR command centre.",
      image: imgFrame2,
    },
    {
      title: "Sales & Order Management",
      description: "Manage leads, quotations, purchase orders, invoicing, and delivery tracking in one connected sales pipeline.",
      image: imgFrame3,
    },
    {
      title: "CRM",
      description: "Track every customer interaction, manage follow-ups, and convert more leads with a CRM built into your ERP — not bolted on.",
      image: imgFrame4,
    },
    {
      title: "Finance & Accounts",
      description: "GST-compliant accounting, accounts payable/receivable, balance sheets, and real-time financial dashboards at your fingertips.",
      image: imgFrame5,
    },
  ];

  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[1120px]" data-name="Frame">
      {services.map((service, index) => (
        <StackingCard
          key={index}
          index={index}
          title={service.title}
          description={service.description}
          image={service.image}
        />
      ))}
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Frame">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[64px] items-center justify-center px-[15px] py-[100px] relative w-full">
          <Frame5 />
          <Frame7 />
        </div>
      </div>
    </div>
  );
}

function Services() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center relative shrink-0 w-[1440px]" data-name="Services">
      <Frame4 />
    </div>
  );
}

export default function App() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full overflow-x-hidden" data-name="Desktop - 9">
      <Frame20 />
      <AboutUs />
      <Services />
    </div>
  );
}