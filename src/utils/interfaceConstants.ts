export interface Errortype {
  message: string;
  type: string;
}

export interface FormType {
  required: string;
}

export interface FormFieldProps {
  placeholder: string;
  label?: string;
  id?: any;
  errors?: Errortype[];
  register?: any;
  form?: FormType;
  type?: string;
  max?: Date | number;
  onPaste?: () => void;
  errorFields?: boolean;
  span: string;
  disable?: boolean;
  watch: any;
}

export interface WithChildren {
  children: React.ReactNode;
}

export interface OnBoardingCardProps extends WithChildren {
  heading: string;
  subHeading: string;
}

export interface MainForDesktopProps extends WithChildren {
  title: {
    headerText: string;
    subTitle: string;
  };
}

export interface ToggleButtonProps {
  mainClass?: string;
  knobClass?: string;
}
