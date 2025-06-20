import React from 'react';

interface DesktopTemplateProps {
  children: React.ReactNode;
}

const DesktopTemplate: React.FC<DesktopTemplateProps> = ({ children }) => (
  <div className="m-auto w-full max-w-[1529px] pt-6">{children}</div>
);

export default DesktopTemplate;
