import Image from "next/image";
import router from "next/router";
import type { ReactNode } from "react";
import React, { useEffect, useState } from "react";
import { useCookies } from "react-cookie";

import CreditScoreFooter from "@/components/credit-score/CreditScoreFooter";
import { CookieNames } from "@/utils/constants";

interface DetailsTemplateProps {
  heading: string;
  children: ReactNode;
  className?: string;
  img?: any;
  childrenClass?: string;
  onClick?: any;
  headingClass?: string;
  notShowGlobalTemp?: boolean;
  creditScore?: boolean;
  paddingX?: string;
  paddingY?: string;
  headerBottomMargin?: string;
  customHeaderStyle?: string;
  arrowClass?: string;
}

const DetailsTemplate = ({
  heading,
  children,
  className,
  img,
  childrenClass,
  onClick,
  headingClass,
  notShowGlobalTemp,
  creditScore,
  paddingX,
  paddingY,
  headerBottomMargin,
  customHeaderStyle,
  arrowClass,
}: DetailsTemplateProps) => {
  const [cookies] = useCookies(CookieNames);
  const [isFlutterWebView, setIsFlutterWebView] = useState(false);

  useEffect(() => {
    if (!window.flutter_inappwebview) return;
    if (cookies?.source === "mobile_app") setIsFlutterWebView(true);
    else setIsFlutterWebView(false);
  }, [cookies?.source]);

  if (notShowGlobalTemp) {
    return (
      <div className={`h-full px-4 py-3 ${childrenClass || ""}`}>
        {children}
      </div>
    );
  }
  return (
    <div className={` ${className || "overflow-auto"} h-dvh`}>
      {!isFlutterWebView ? (
        <div
          className={`sticky top-0 z-50 ${headerBottomMargin || "mb-5"} 
         ${
           customHeaderStyle || "bg-white-0 shadow-md"
         } flex items-start gap-5  px-4 py-3  ${
            img ? "justify-between" : null
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-6">
              <img
                onClick={() => (onClick ? onClick() : router.back())}
                className={`cursor-pointer  ${arrowClass}`}
                src="/arrowLeft.svg"
                alt="go back"
              />
            </div>
            <h3 className={`text-base font-semibold ${headingClass || ""}`}>
              {heading}
            </h3>
          </div>
          {img ? (
            <Image
              src={img}
              alt="img"
              className="h-[25.8px] w-16 object-cover"
            />
          ) : null}
        </div>
      ) : null}
      <div
        className={`h-fit  ${paddingX || "px-4"} ${paddingY || "py-3"} ${
          childrenClass || ""
        }`}
      >
        {children}
        {creditScore && (
          <div className="mt-10">
            <CreditScoreFooter />
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailsTemplate;
