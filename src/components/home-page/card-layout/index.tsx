import Image from 'next/image';

interface CardLayoutProps {
  heading: string;
  children: React.ReactNode;
  img: string | undefined;
}

const CardLayout: React.FC<CardLayoutProps> = ({ heading, children, img }) => (
  <div
    className="relative max-w-[342px] rounded-[11px] bg-white-0"
    style={{ boxShadow: '0px 4px 11.3px 0px rgba(175, 175, 175, 0.25)' }}
  >
    <div className="relative flex items-center gap-4 rounded-t-[11px] bg-blue-c15 px-4 py-3">
      {/* <Image
        src={SideLineCard}
        alt="SideLineCard"
        className="absolute bottom-0 left-[63%]"
        style={{ clipPath: 'ellipse(24% 23% at 100% 0%)' }}
      /> */}
      <Image src={img} alt="img" className="size-7" width={29} height={29} />
      <h1 className="text-[15px] font-semibold text-blue-c7">{heading}</h1>
    </div>
    <div className="p-5 pt-4">{children}</div>
  </div>
);

export default CardLayout;
