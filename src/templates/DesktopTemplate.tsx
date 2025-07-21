import React from 'react';

interface DesktopTemplateProps {
  children: React.ReactNode;
  height?: string;
}

const DesktopTemplate: React.FC<DesktopTemplateProps> = ({
  children,
  height,
}) => (
  <div className={`m-auto w-full max-w-[1529px] pt-6 ${height}`}>
    {children}
  </div>
);

export default DesktopTemplate;
