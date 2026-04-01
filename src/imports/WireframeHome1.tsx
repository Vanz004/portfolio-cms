function Link() {
  return (
    <div className="h-[21.062px] relative shrink-0 w-[78.052px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-nowrap">Your Name</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="h-[23.988px] relative shrink-0 w-[42.874px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#364153] text-[16px] text-nowrap top-[-1.83px]">Home</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="h-[23.988px] relative shrink-0 w-[37.207px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#364153] text-[16px] text-nowrap top-[-1.83px]">Work</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="h-[23.988px] relative shrink-0 w-[43.569px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#364153] text-[16px] text-nowrap top-[-1.83px]">About</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[23.988px] relative shrink-0 w-[187.642px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[31.996px] items-center relative size-full">
        <Link1 />
        <Link2 />
        <Link3 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[23.988px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between relative size-full">
          <Link />
          <Container />
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  return (
    <div className="h-[57.154px] relative shrink-0 w-full" data-name="Navbar">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0px_0px_1.17px] border-solid inset-0 pointer-events-none" />
      <div className="size-full">
        <div className="content-stretch flex flex-col items-start pb-[1.17px] pt-[15.998px] px-[120.231px] relative size-full">
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return <div className="absolute bg-[#e5e7eb] h-[519.997px] left-0 top-0 w-[1344.485px]" data-name="Container" />;
}

function Heading() {
  return (
    <div className="h-[47.994px] relative shrink-0 w-full" data-name="Heading 1">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[48px] left-0 text-[#101828] text-[48px] text-nowrap top-[-5.19px]">{`Hello, I'm a Designer & Developer`}</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[64.979px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[32.5px] left-0 text-[#364153] text-[20px] top-[-2.66px] w-[832px]">I create meaningful digital experiences through thoughtful design and clean code. Specializing in UX/UI design, brand identity, and web development.</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="basis-0 grow h-[136.961px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[23.988px] items-start relative size-full">
        <Heading />
        <Paragraph />
      </div>
    </div>
  );
}

function Container4() {
  return <div className="bg-[#e5e7eb] rounded-[3.92632e+07px] shrink-0 size-[223.989px]" data-name="Container" />;
}

function Container5() {
  return (
    <div className="absolute content-stretch flex gap-[47.994px] h-[223.989px] items-center left-[120.23px] top-[567.99px] w-[1104.022px]" data-name="Container">
      <Container3 />
      <Container4 />
    </div>
  );
}

function Hero() {
  return (
    <div className="absolute h-[839.974px] left-0 top-0 w-[1344.485px]" data-name="Hero">
      <Container2 />
      <Container5 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[36px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[36px] left-[552.3px] text-[#101828] text-[30px] text-center text-nowrap top-[-3.34px] translate-x-[-50%]">My Work</p>
    </div>
  );
}

function Container6() {
  return <div className="bg-[#e5e7eb] h-[191.993px] shrink-0 w-full" data-name="Container" />;
}

function Heading2() {
  return (
    <div className="absolute h-[23.988px] left-[16px] top-[16px] w-[312.335px]" data-name="Heading 3">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-1.83px]">Project One</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute content-stretch flex h-[20.002px] items-start left-[16px] top-[43.97px] w-[312.335px]" data-name="Paragraph">
      <p className="basis-0 font-['Arimo:Regular',sans-serif] font-normal grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[14px]">Digital Design</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute h-[47.976px] left-[16px] top-[71.96px] w-[312.335px]" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#364153] text-[16px] top-[-1.83px] w-[291px]">A beautiful digital experience for modern users.</p>
    </div>
  );
}

function Link4() {
  return (
    <div className="absolute content-stretch flex h-[18.722px] items-start left-[16px] top-[135.44px] w-[58.36px]" data-name="Link">
      <p className="[text-underline-position:from-font] decoration-solid font-['Arimo:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#101828] text-[14px] text-nowrap underline">See more</p>
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[171.918px] relative shrink-0 w-full" data-name="Container">
      <Heading2 />
      <Paragraph1 />
      <Paragraph2 />
      <Link4 />
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute h-[366.252px] left-0 rounded-[10px] top-0 w-[346.671px]" data-name="Container">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[1.17px] relative rounded-[inherit] size-full">
        <Container6 />
        <Container7 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.17px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container9() {
  return <div className="bg-[#e5e7eb] h-[191.993px] shrink-0 w-full" data-name="Container" />;
}

function Heading3() {
  return (
    <div className="absolute h-[23.988px] left-[16px] top-[16px] w-[312.335px]" data-name="Heading 3">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-1.83px]">Project Two</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute content-stretch flex h-[20.002px] items-start left-[16px] top-[43.97px] w-[312.335px]" data-name="Paragraph">
      <p className="basis-0 font-['Arimo:Regular',sans-serif] font-normal grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[14px]">UX + UI Design</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute h-[47.976px] left-[16px] top-[71.96px] w-[312.335px]" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#364153] text-[16px] top-[-1.83px] w-[234px]">User-centered design focused on accessibility.</p>
    </div>
  );
}

function Link5() {
  return (
    <div className="absolute content-stretch flex h-[18.722px] items-start left-[16px] top-[135.44px] w-[58.36px]" data-name="Link">
      <p className="[text-underline-position:from-font] decoration-solid font-['Arimo:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#101828] text-[14px] text-nowrap underline">See more</p>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[171.918px] relative shrink-0 w-full" data-name="Container">
      <Heading3 />
      <Paragraph3 />
      <Paragraph4 />
      <Link5 />
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute h-[366.252px] left-[378.67px] rounded-[10px] top-0 w-[346.671px]" data-name="Container">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[1.17px] relative rounded-[inherit] size-full">
        <Container9 />
        <Container10 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.17px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container12() {
  return <div className="bg-[#e5e7eb] h-[191.993px] shrink-0 w-full" data-name="Container" />;
}

function Heading4() {
  return (
    <div className="absolute h-[23.988px] left-[16px] top-[16px] w-[312.353px]" data-name="Heading 3">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#101828] text-[16px] text-nowrap top-[-1.83px]">Project Three</p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute content-stretch flex h-[20.002px] items-start left-[16px] top-[43.97px] w-[312.353px]" data-name="Paragraph">
      <p className="basis-0 font-['Arimo:Regular',sans-serif] font-normal grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[14px]">Brand Identity</p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="absolute h-[23.988px] left-[16px] top-[71.96px] w-[312.353px]" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#364153] text-[16px] text-nowrap top-[-1.83px]">Complete brand refresh and visual system.</p>
    </div>
  );
}

function Link6() {
  return (
    <div className="absolute content-stretch flex h-[18.722px] items-start left-[16px] top-[111.46px] w-[58.36px]" data-name="Link">
      <p className="[text-underline-position:from-font] decoration-solid font-['Arimo:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#101828] text-[14px] text-nowrap underline">See more</p>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[147.931px] relative shrink-0 w-full" data-name="Container">
      <Heading4 />
      <Paragraph5 />
      <Paragraph6 />
      <Link6 />
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute h-[366.252px] left-[757.33px] rounded-[10px] top-0 w-[346.689px]" data-name="Container">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[1.17px] relative rounded-[inherit] size-full">
        <Container12 />
        <Container13 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.17px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[366.252px] relative shrink-0 w-full" data-name="Container">
      <Container8 />
      <Container11 />
      <Container14 />
    </div>
  );
}

function MyWork() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[47.994px] h-[578.229px] items-start left-[96.24px] pb-0 pt-[63.992px] px-[23.988px] top-[839.97px] w-[1151.997px]" data-name="MyWork">
      <Heading1 />
      <Container15 />
    </div>
  );
}

function Cta() {
  return (
    <div className="absolute h-[23.988px] left-[608.03px] top-[1421.2px] w-[128.422px]" data-name="CTA">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-[64.5px] text-[#9810fa] text-[16px] text-center top-[-1.83px] translate-x-[-50%] w-[129px]">See all my work →</p>
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[36px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[36px] left-[488.24px] text-[#101828] text-[30px] text-center text-nowrap top-[-3.34px] translate-x-[-50%]">About Me</p>
    </div>
  );
}

function Quote() {
  return (
    <div className="h-[63.992px] relative shrink-0 w-full" data-name="Quote">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[32px] left-0 text-[#101828] text-[24px] top-[-2px] w-[422px]">“Design is not just what it looks like and feels like. Design is how it works.”</p>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[155.884px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[26px] left-0 text-[#364153] text-[16px] top-[-1.66px] w-[435px]">{`I'm a designer and developer passionate about creating digital experiences that are both beautiful and functional. With over 5 years of experience, I help brands tell their stories through thoughtful design and clean code. When I'm not designing, you'll find me exploring new technologies and contributing to open-source projects.`}</p>
    </div>
  );
}

function Container16() {
  return (
    <div className="basis-0 grow h-[235.874px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[15.998px] items-start relative size-full">
        <Quote />
        <Paragraph7 />
      </div>
    </div>
  );
}

function Container17() {
  return <div className="bg-[#e5e7eb] h-[319.995px] rounded-[10px] shrink-0 w-[488.001px]" data-name="Container" />;
}

function Container18() {
  return (
    <div className="content-stretch flex gap-[47.994px] h-[319.995px] items-center relative shrink-0 w-full" data-name="Container">
      <Container16 />
      <Container17 />
    </div>
  );
}

function About() {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex flex-col gap-[47.994px] h-[531.972px] items-start left-[160.24px] pb-0 pt-[63.992px] px-[23.988px] top-[1490.18px] w-[1023.996px]" data-name="About">
      <Heading5 />
      <Container18 />
    </div>
  );
}

function MainContent() {
  return (
    <div className="h-[2022.157px] relative shrink-0 w-full" data-name="Main Content">
      <Hero />
      <MyWork />
      <Cta />
      <About />
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[20.002px] relative shrink-0 w-[239.658px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] top-[-2px] w-[240px]">© 2025 Your Name. All rights reserved.</p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="h-[20.002px] relative shrink-0 w-[33.038px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#4a5565] text-[14px] text-nowrap">Email</p>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="h-[20.002px] relative shrink-0 w-[52.071px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#4a5565] text-[14px] text-nowrap">LinkedIn</p>
      </div>
    </div>
  );
}

function Link9() {
  return (
    <div className="h-[20.002px] relative shrink-0 w-[41.741px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#4a5565] text-[14px] text-nowrap">Twitter</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[20.002px] relative shrink-0 w-[174.825px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[23.988px] items-start relative size-full">
        <Link7 />
        <Link8 />
        <Link9 />
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[20.002px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between relative size-full">
          <Paragraph8 />
          <Container19 />
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="h-[85.164px] relative shrink-0 w-full" data-name="Footer">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.17px_0px_0px] border-solid inset-0 pointer-events-none" />
      <div className="size-full">
        <div className="content-stretch flex flex-col items-start pb-0 pt-[33.166px] px-[120.231px] relative size-full">
          <Container20 />
        </div>
      </div>
    </div>
  );
}

export default function WireframeHome() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="WIREFRAME home 1">
      <Navbar />
      <MainContent />
      <Footer />
    </div>
  );
}