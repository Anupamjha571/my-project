/* eslint-disable no-nested-ternary */
import moment from 'moment';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
// import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { useQueryClient } from 'react-query';

import Button from '@/components/Button';
import CancelPaymentModal from '@/components/cancelModal';
import DirectorDetailsModal from '@/components/director-details-modal';
import Loader from '@/components/loader';
import MultiFormWrapper from '@/components/multiFormWrapper';
import MultiSelect from '@/components/multiSelect';
import PromocodeDetails from '@/components/PromocodeDetails';
import Table from '@/components/Table';
import { useFetch } from '@/hooks/useFetch';
import CrossIcon from '@/public/cross-icon.svg';
import DeleteLogo from '@/public/deleteBin.svg';
import {
  CREATE_COUPON,
  DELETE_COUPON,
  GET_CART_CONSTRAINTS,
  GET_CART_CONSTRAINTS_ATTRIBUTES,
  GET_COUPON_CONTEXT,
  GET_COUPON_CONTEXT_ATT,
  GET_PRIMARY_CONSTRAINTS,
  GET_PRIMARY_CONSTRAINTS_ATTRIBUTES,
  PROMOCODE,
  UPDATE_PROMOCODE,
} from '@/utils/APIConstant';
import { CookieNames, indianCities, indianStates } from '@/utils/constants';
import FetchApi from '@/utils/FetchApi';
import { formatCurrency } from '@/utils/helper';
import { attachParams } from '@/utils/urlHelper';

const constraintsValidityForm = [
  {
    label: 'From Date',
    type: 'date',
    min: 'true',
    id: 'constraintsForm',
    placeholder: '',
  },
  {
    label: 'To Date',
    type: 'date',
    id: 'constraintsTill',
    placeholder: '',
  },
];
const createPromoCode = [
  // {
  //   label: 'Type',
  //   inputType: 'select',
  //   id: 'promocodeTypeCopy',
  //   placeholder: 'Select type...',
  //   disabled: true,
  //   selectProps: [
  //     { label: 'COUPON', value: 'COUPON' },
  //     { label: 'VOUCHER', value: 'VOUCHER' },
  //   ],
  //   form: {
  //     required: 'Type is required',
  //   },
  // },
  {
    label: 'Valid from',
    type: 'date',
    id: 'validFrom',
    min: true,
    form: {
      required: 'Valid from is required',
    },
  },
  {
    label: 'Valid till',
    type: 'date',
    id: 'validTill',
    form: {
      required: 'Valid till is required',
    },
  },
  {
    label: 'Maximum uses',
    type: 'number',
    id: 'maxUses',
    placeholder: 'Enter...',
    form: {
      required: 'Maximum uses are required',
    },
  },

  {
    label: 'Auto apply',
    inputType: 'select',
    id: 'autoApply',
    placeholder: 'Select Yes or No...',
    selectProps: [
      { label: 'Yes', value: true },
      { label: 'No', value: false },
    ],
    form: {
      required: "Please select 'Yes' or 'No'",
    },
  },
  {
    label: 'Description',
    type: 'textarea',
    id: 'couponDescription',
    span: 'three',
    className: '!max-h-fit !min-h-fit',
    placeholder: 'Enter description...',
    form: {
      required: 'Description is required',
    },
  },
];
const CopyPromoCodeForm = [
  {
    label: 'Promocode Type',
    inputType: 'select',
    id: 'promocodeTypeCopy',
    placeholder: 'select promocode type...',
    disabled: true,
    selectProps: [
      { label: 'COUPON', value: 'COUPON' },
      { label: 'SCHEME', value: 'SCHEME' },
    ],
    form: {
      required: 'Promocode type is required',
    },
  },
  {
    label: 'Valid from',
    type: 'date',
    id: 'validFromCopy',
    min: true,
    form: {
      required: 'Valid from is required',
    },
  },
  {
    label: 'Valid till',
    type: 'date',
    id: 'validTillCopy',
    form: {
      required: 'Valid till is required',
    },
  },
  {
    label: 'Maximum uses',
    type: 'number',
    id: 'maxUsesCopy',
    placeholder: 'Enter...',
    form: {
      required: 'Maximum uses are required',
    },
  },

  {
    label: 'Auto apply',
    inputType: 'select',
    id: 'autoApplyCopy',
    placeholder: 'Select Yes or No...',
    selectProps: [
      { label: 'Yes', value: true },
      { label: 'No', value: false },
    ],
    form: {
      required: "Please select 'Yes' or 'No'",
    },
  },
  {
    label: 'Description',
    type: 'text',
    id: 'couponDescriptionCopy',
    placeholder: 'Enter description...',
    form: {
      required: 'Description is required',
    },
  },
];
const CopyRuleConfig = [
  {
    label: 'Condition',
    type: 'textarea',
    disabled: true,
    span: 'two',
    id: 'conditionCopy',
    placeholder: 'Condition...',
  },
  {
    label: 'Action',
    type: 'textarea',
    disabled: true,
    span: 'two',
    id: 'actionCopy',
    placeholder: 'Action...',
  },
];
const StateDataForCopyPromocode = {
  couponDescriptionCopy: '',
  promocodeTypeCopy: '',
  validFromCopy: '',
  validTillCopy: '',
  maxUsesCopy: '',
  autoApplyCopy: '',
  constraintsFormCopy: '',
  constraintsTillCopy: '',
  conditionCopy: '',
  actionCopy: '',
};

const StateDataForAddPromocode = {
  couponDescription: '',
  context: '',
  attribute: '',
  operator: '',
  value: '',
  validFrom: '',
  validTill: '',
  maxUses: '',
  autoApply: '',
  constraintsForm: '',
  constraintsTill: '',
  isVoucher: '',
};

const createAndPromocode = [
  {
    label: 'Context',
    inputType: 'select',
    id: 'andContext',
    placeholder: 'Select...',
    selectProps: [],
  },
  {
    label: 'Attribute',
    inputType: 'select',
    id: 'andAttribute',
    disabelFields: ['andContext'],
    validateFeild: ['andContext'],
    placeholder: 'select...',
    selectProps: [],
  },
  {
    label: 'Operator',
    inputType: 'select',
    id: 'andOperator',
    validateFeild: ['andAttribute'],
    disabelFields: ['andAttribute'],
    placeholder: 'select...',
    selectProps: [
      { label: 'Equal to', value: '==' },
      { label: 'Greater than', value: '>' },
      { label: 'Greater than equal', value: '>=' },
    ],
  },
  {
    label: 'Value',
    type: 'text',
    id: 'andValue',
    disabelFields: ['andOperator'],
    validateValueFeild: ['andOperator'],
    placeholder: 'Enter Value',
  },
];

const StateDataForAnd = {
  andContext: '',
  andAttribute: '',
  andOperator: '',
  andValue: '',
};
const simpleRuleState = {
  ruleConfig: '',
};
const newActionConst = [
  {
    label: 'Offer type',
    id: 'offerSkuType',
    form: [{ required: 'Required!' }],
    inputType: 'select',
    placeholder: 'Select Type...',
    selectProps: [
      {
        label: 'Cart',
        value: 'cart',
      },
      // {
      //   label: 'Item',
      //   value: 'item',
      // },
      {
        label: 'Free SKU',
        value: 'freeSku',
      },
    ],
  },
  {
    // item case
    label: 'Applicable to',
    id: 'applicable',
    inputType: 'select',
    placeholder: 'select...',
    selectProps: [
      {
        label: 'All',
        value: 'all',
      },
      {
        label: 'SKU',
        value: 'sku',
      },
    ],
  },
  {
    // item case
    label: 'Select SKU',
    id: 'actionSku',
    url: GET_CART_CONSTRAINTS_ATTRIBUTES,
    inputType: 'asyncSelect',
    apiFor: 'cartConstraints',
    placeholder: 'select...',
  },
  {
    label: 'Discount type',
    id: 'discType',
    inputType: 'select',
    form: [{ required: 'Required!' }],
    placeholder: 'Select...',
    selectProps: [
      {
        label: 'Percent',
        value: 'PERCENT',
      },
      {
        label: 'Value',
        value: 'VALUE',
      },
    ],
  },
  {
    label: 'Value',
    id: 'discVal',
    inputType: 'number',
    form: [{ required: 'Required!' }],
    placeholder: 'Enter...',
  },
];
const stateSkuAction = {
  offerSkuType: '',
  discType: '',
  discVal: '',
  applicable: '',
  skuHashMap: {},
};

const CreatePrimaryConstraints = [
  {
    label: 'Primary Constraints',
    id: 'primaryConstraints',
    inputType: 'select',
    placeholder: 'Select...',
    selectProps: [],
  },
  {
    label: 'Primary Constraints Attributes',
    id: 'primaryConstAttr',
    inputType: 'multiSelectWithSearch',
    topLabel: true,
    borderColor: '#70747b',
    borderRadius: 5,
    // className: '!w-full !mb-2',
    span: 'col-span-4',
    disabled: true,
    // minHeight: 28,
    selectProps: [],
    placeholder: 'Search...',
  },
];
const CreateCartConstraints = [
  {
    label: 'Cart Constraints',
    id: 'cartConstraints',
    inputType: 'select',
    placeholder: 'Select...',
    selectProps: [],
  },
  {
    label: 'Cart Constraints Attributes',
    id: 'cartConstAttr',
    inputType: 'multiSelectWithSearch',
    span: 'col-span-3',
    topLabel: true,
    borderColor: '#70747b',
    borderRadius: 5,
    // className: '!w-full !mb-2',
    // minHeight: 28,
    selectProps: [],
    placeholder: 'Select...',
  },
  // {
  //   label: 'All included',
  //   type: 'checkbox',
  //   className: 'flex items-center',
  //   id: 'isCartConstAttr',
  // },
];
const PrimaryConstStateData = {
  primaryConstraints: '',
  primaryConstAttr: '',
};
const CartConstStateData = {
  cartConstraints: '',
  isCartConstAttr: false,
  cartConstAttr: '',
};

const filterOptions = [
  {
    label: 'Promocode Type',
    value: '',
  },
  {
    label: 'All',
    value: ' ',
  },
  {
    label: 'Scheme',
    value: true,
  },
  {
    label: 'Coupon',
    value: false,
  },
];
const Promocode = () => {
  const [cookies] = useCookies(CookieNames);
  const router = useRouter();
  // const cookies = {
  //   // Ds temp token
  //   token:
  //     'eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJMTVNuM21wRThkeUlnRGktVkp0c3JpS3NlV19pSGxxOGFnd0s5aklObDJFIn0.eyJleHAiOjE3ODI5MzA3OTEsImlhdCI6MTc1MTQ4MTE5MSwianRpIjoiYTNkZDk0MjctYjE3NS00YTMzLWI3NGMtY2NlMTEzYTRkZTMzIiwiaXNzIjoiaHR0cHM6Ly9rZXljbG9hay1wcm9kLmtyZWRtaW50LmluL3JlYWxtcy9kc2dyb3VwIiwiYXVkIjoiYWNjb3VudCIsInN1YiI6ImExYjFkYTNhLWUzMzQtNGE5MC05OTg3LTBkOWI3ZGRkNmQwMiIsInR5cCI6IkJlYXJlciIsImF6cCI6ImRzLWNsaWVudCIsInNlc3Npb25fc3RhdGUiOiJiMmU5NWU4OC0xNjFjLTRhZGItODY1Mi1lOTIzODcxNjYyMTEiLCJhY3IiOiIxIiwiYWxsb3dlZC1vcmlnaW5zIjpbIi8qIl0sInJlYWxtX2FjY2VzcyI6eyJyb2xlcyI6WyJTVVBFUl9BRE1JTiIsIm9mZmxpbmVfYWNjZXNzIiwiZGVmYXVsdC1yb2xlcy1kc2dyb3VwIiwidW1hX2F1dGhvcml6YXRpb24iXX0sInJlc291cmNlX2FjY2VzcyI6eyJhY2NvdW50Ijp7InJvbGVzIjpbIm1hbmFnZS1hY2NvdW50IiwibWFuYWdlLWFjY291bnQtbGlua3MiLCJ2aWV3LXByb2ZpbGUiXX19LCJzY29wZSI6InByb2ZpbGUgZW1haWwiLCJzaWQiOiJiMmU5NWU4OC0xNjFjLTRhZGItODY1Mi1lOTIzODcxNjYyMTEiLCJlbWFpbF92ZXJpZmllZCI6ZmFsc2UsIm5hbWUiOiJBbWl0IEt1bWFyIiwicHJlZmVycmVkX3VzZXJuYW1lIjoiYW1pdC5rdW1hcjdAZHNncm91cC5jb20iLCJnaXZlbl9uYW1lIjoiQW1pdCBLdW1hciIsImVtYWlsIjoiYW1pdC5rdW1hcjdAZHNncm91cC5jb20ifQ.ZDbC50usPQ3ku2XtQ1IolTkve8ONU6LI1PzJV64oAbM6AKuan0wxyywDATXUPHXcVocDDk_zIb4ncisHoCK6LdmSz5fCevX2Cu8vCMmYwZ17bOHPGfBygnKOOGgGkqwlMdbQ-q_CwGr50d9ZOeLV2DNIDMcYtJ_BP3Om241zyJp6MdyeaadpFgeEXybmYT7EDU7YfgaivXVHQiE_S3fJMuUKDnFC5AhRMRoQDGNcPCf0fywrnGLdQvrpHrXy-ShVw_BTAhTal7y1jVHHwKpUbHoiMb3G_KsnICzleY_AKseZnbqiPF63exEVv65KQcY5emLmrCWB-ZB8_qpTn5Mu1g',
  // };
  const [showAction, setShowAction] = useState(false);
  const [selectedStates, setSelectedStates] = useState([]);
  const [selectedCities, setSelectedCities] = useState([]);
  const [disableAndform, setDisableAndForm] = useState(false);
  const [formType, setFormType] = useState('');
  const [enteries, setEnteries] = useState(10);
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const [editModal, setEditModal] = useState<boolean>(false);
  const [promoLoader, setPromoLoader] = useState<boolean>(false);
  const [stateData, setStateData] = useState(StateDataForAddPromocode);
  const [stateAndData, setAndStateData] = useState(StateDataForAnd);
  const [stateSkuActionData, setStateSkuActionData] = useState(stateSkuAction);
  const [pageIndex, setPageIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [modal, setModal] = useState<boolean>(false);
  const [feidlId, setFeidlId] = useState<string>('');
  const [editPromoDetails, setEditPromoDetails] = useState({});
  const [primaryCount, setPrimaryCount] = useState(0);
  const [selectedFilter, setSelectedFilter] = useState('');
  const [primaryConstraintsForm, setPrimaryConstraintsForm] = useState([
    { done: false, count: 0, form: CreatePrimaryConstraints },
  ]);
  const [voucherModal, setVoucherModal] = useState(false);
  const [isPrimaryConstraintsDone, setIsPrimaryConstraintsDone] =
    useState(false);

  const [primaryHubList, setPrimaryHubList] = useState(null);

  const [cartConstraintsForm, setCartConstraintsForm] = useState([
    { done: false, count: 0, form: CreateCartConstraints },
  ]);
  const [openCartContraints, setOpenCartContraints] = useState(false);
  const [stateDataForPrimaryConst, setStateDataForPrimaryConst] = useState(
    PrimaryConstStateData
  );
  const [stateDataForCartConst, setStateDataForCartConst] =
    useState(CartConstStateData);

  const [andForm, setAndForm] = useState([createAndPromocode]);
  const [ruleConfigState, setRuleConfigState] = useState(simpleRuleState);
  const couponQueryClient = useQueryClient();
  const [actionSkuSelction, setActionSkuSelection] = useState(false);
  const [newActionForm, setNewActionForm] = useState([
    { level: 0, form: [newActionConst[0]] },
  ]);
  const [actionAddButton, setActionAddButton] = useState<null | number>(null);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [inputValues, setInputValues] = useState({});
  const [copyForm, setCopyForm] = useState(CopyPromoCodeForm);
  const [copyPromocodeStateData, setCopyPromocodeStateData] = useState(
    StateDataForCopyPromocode
  );
  const [skuOptions, setSkuOptions] = useState(null);
  const [couponDetails, setCouponDetails] = useState(null);
  const [detailsModal, setDetailsModal] = useState(false);
  const [disableLastRow, setDisableLastRow] = useState(false);
  const [andArr, setAndArr] = useState([]);
  const [andObj, setAndObj] = useState({});

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    clearErrors,
    trigger,
    reset,
    control,
    watch,
    formState: { errors },
  } = useForm({ mode: 'onSubmit' });
  const toggleVoucherModal = () => {
    setVoucherModal((preVal) => !preVal);
  };
  const handleInputChange = (value, option) => {
    setInputValues({
      ...inputValues,
      [option.value]: value,
    });
  };

  const searchHandle = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === 'all') {
      setSearchQuery('');
      return;
    }
    setSearchQuery(e.target.value.toUpperCase().trim());
  };
  const fetchCopyPromoDetails = async (id) => {
    setPromoLoader(true);
    try {
      const resData = await FetchApi(`${UPDATE_PROMOCODE}/${id}`, 'GET', {
        Authorization: `Bearer ${cookies?.token}`,
        orgId: cookies?.orgId || '',
      });

      const { payload } = resData;
      if (payload) {
        setCopyPromocodeStateData({
          ...copyPromocodeStateData,
          maxUsesCopy: payload?.constraints?.maxUses,
          couponDescriptionCopy: payload?.description,
          autoApplyCopy: payload?.autoApply,
          promocodeTypeCopy: payload?.isScheme === true ? 'SCHEME' : 'COUPON',
          conditionCopy: payload?.ruleConfig?.condition,
          actionCopy: payload?.ruleConfig?.action,
        });
        setEditPromoDetails({
          ...payload?.constraints,
          id: payload?.id,
          isScheme: payload?.isScheme,
          discount: payload?.discount,
          autoApply: payload?.autoApply,
          PromoDescription: payload?.description,
          primaryConstraints: payload?.primaryConstraints,
          cartConstraints: payload?.cartConstraints,
          schemeConstraints: payload?.schemeConstraints,
          discountType: payload?.discountType,
          freeSkus: payload?.freeSkus,
        });
        if (payload?.isScheme === true) {
          setCopyForm(
            copyForm?.filter(
              (ele) => ele?.id !== 'autoApplyCopy' && ele?.id !== 'maxUsesCopy'
            )
          );
        } else {
          setCopyForm(CopyPromoCodeForm);
        }
      }
      setPromoLoader(false);
    } catch (error) {
      setPromoLoader(false);
    }
  };

  const columnData = [
    {
      Header: 'Code',
      accessor: 'code',
      Cell: ({ value, row }: any) => (
        <div
          className={`cursor-pointer whitespace-nowrap hover:underline`}
          onClick={() => {
            setDetailsModal(true);
            setCouponDetails(row?.original);
          }}
        >
          {value}
        </div>
      ),
    },
    {
      Header: 'Description',
      accessor: 'description',
      Cell: ({ value }: any) => (
        <div className="group relative whitespace-nowrap">
          <div className="pointer-events-none w-44 overflow-hidden truncate">
            {value || '---'}
          </div>
          <div className="absolute left-0 top-[-10px] z-50 -ml-2 hidden rounded border border-gray-300 bg-white-0 p-2  group-hover:block">
            {value || '---'}
          </div>
        </div>
      ),
    },
    {
      Header: 'Discount',
      accessor: 'discount',
      Cell: ({ value }: any) => (
        <div className={`whitespace-nowrap`}>{value}</div>
      ),
    },
    {
      Header: 'Max Uses',
      accessor: 'maxUses',
      Cell: ({ row }: any) => {
        return (
          <div className={`whitespace-nowrap`}>
            {row?.original?.constraints?.maxUses || '---'}
          </div>
        );
      },
    },
    {
      Header: 'Min Value',
      accessor: 'minValue',
      Cell: ({ row }: any) => {
        return (
          <div className={`whitespace-nowrap`}>
            {formatCurrency(row?.original?.constraints?.minValue) || '---'}
          </div>
        );
      },
    },
    {
      Header: 'Max Value',
      accessor: 'maxValue',
      Cell: ({ row }: any) => {
        return (
          <div className={`whitespace-nowrap`}>
            {row?.original?.constraints?.maxValue || '---'}
          </div>
        );
      },
    },

    {
      Header: 'Valid From',
      accessor: 'validFrom',
      Cell: ({ row }: any) => {
        return (
          <div className={`whitespace-nowrap`}>
            {row?.original?.constraints?.validFrom
              ? moment(row?.original?.constraints?.validFrom).format(
                  'DD-MM-YYYY'
                )
              : '---'}
          </div>
        );
      },
    },
    {
      Header: 'Valid Till',
      accessor: 'validTill',
      Cell: ({ row }: any) => {
        return (
          <div className={`whitespace-nowrap`}>
            {row?.original?.constraints?.validTill
              ? moment(row?.original?.constraints?.validTill).format(
                  'DD-MM-YYYY'
                )
              : '---'}
          </div>
        );
      },
    },
    {
      Header: 'Enabled',
      accessor: 'enabled',
      Cell: ({ value }: any) => (
        <div className={`whitespace-nowrap`}>{value ? 'True' : 'False'}</div>
      ),
    },
    {
      Header: 'Action',
      accessor: 'action',
      Cell: ({ row }) => {
        return (
          <div className={`flex justify-between gap-2`}>
            <div
              data-tip={`${row?.original?.enabled && 'Delete'}`}
              className={`${row?.original?.enabled && 'tooltip'} `}
            >
              <Image
                src={DeleteLogo}
                alt="DeleteLogo"
                className={
                  row?.original?.enabled ? 'cursor-pointer' : ' opacity-50'
                }
                onClick={() => {
                  if (!row?.original?.enabled) return;
                  setDeleteModal(true);
                  setFeidlId(row.original.id);
                }}
              />
            </div>
          </div>
        );
      },
    },
    // {
    //   Header: 'Copy Promocode',
    //   accessor: 'copy',
    //   Cell: ({ row }) => {
    //     return (
    //       <div className={`flex justify-between gap-2`}>
    //         <Button
    //           btnName="Copy"
    //           btnType="primary"
    //           type="button"
    //           className="!w-fit !rounded-md !text-xs"
    //           onClick={() => {
    //             fetchCopyPromoDetails(row?.original?.id);
    //             setEditModal(true);
    //           }}
    //         />
    //       </div>
    //     );
    //   },
    // },
  ];
  useEffect(() => {
    const validFromDate = new Date(stateData?.validFrom);
    const valitTillDate = new Date(stateData?.validTill);
    if (valitTillDate >= validFromDate) {
      clearErrors('validTill');
      clearErrors('validFrom');
    }
  }, [stateData?.validFrom, stateData?.validTill]);
  useEffect(() => {
    const validFromDate = new Date(copyPromocodeStateData?.validFromCopy);
    const valitTillDate = new Date(copyPromocodeStateData?.validTillCopy);
    if (valitTillDate >= validFromDate) {
      clearErrors('validTillCopy');
      clearErrors('validFromCopy');
    }
  }, [
    copyPromocodeStateData?.validFromCopy,
    copyPromocodeStateData?.validTillCopy,
  ]);
  useEffect(() => {
    const FromDate = new Date(stateData?.constraintsForm);
    const TillDate = new Date(stateData?.constraintsTill);
    if (TillDate >= FromDate) {
      clearErrors('constraintsTill');
      clearErrors('constraintsForm');
    }
  }, [stateData?.constraintsForm, stateData?.constraintsTill]);
  const toggleModal = () => {
    setModal(!modal);
    setAndArr([]);
    setStateData(StateDataForAddPromocode);
    setStateData(StateDataForAddPromocode);
    setAndStateData(StateDataForAnd);
    setRuleConfigState(simpleRuleState);
    setStateSkuActionData(stateSkuAction);
    setSelectedOptions([]);
    setInputValues({});
    setIsPrimaryConstraintsDone(false);
    setStateDataForPrimaryConst(PrimaryConstStateData);
    setStateDataForCartConst(CartConstStateData);
    setOpenCartContraints(false);
    setPrimaryCount(0);
    setSelectedCities([]);
    setSelectedStates([]);
    setPrimaryConstraintsForm([
      {
        done: false,
        count: 0,
        form: CreatePrimaryConstraints,
      },
    ]);
    reset();
  };

  const toggleEditModal = () => {
    if (editPromoDetails?.isScheme === true) {
      setCopyForm(CopyPromoCodeForm);
    } else {
      setCopyForm(
        CopyPromoCodeForm?.filter(
          (ele) => ele?.id !== 'autoApplyCopy' && ele?.id !== 'maxUsesCopy'
        )
      );
    }
    setEditModal(!editModal);
    setCopyPromocodeStateData(StateDataForCopyPromocode);
    clearErrors();
  };

  const fetchData = async (pageSize: number, page: number, query: string) => {
    const leadUrl = attachParams(PROMOCODE, {
      size: pageSize,
      page,
      query,
      paged: true,
      isVoucher: router?.pathname === '/vouchers',
      // isScheme: selectedFilter,
    });
    const resData = await FetchApi(leadUrl?.href, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      orgId: cookies?.orgId || '',
    });
    return resData;
  };

  const {
    data: promoData,
    isLoading: promoDataLoading,
    isFetching: ispromoDataFetching,
    isError: isErrorpromoData,
    refetch: refetchPromocodes,
  } = useFetch({
    name: [
      'getLeadTableData',
      pageIndex,
      searchQuery,
      enteries,
      selectedFilter,
      router?.pathname,
    ],
    fn: () => fetchData(enteries, pageIndex, searchQuery),
  });
  const getPrimaryConstraintsMobile = (str) => {
    const pattern = /"(\d+)"/;
    const match = str.match(pattern);
    const firstValue = match ? match[1] : null;
    return firstValue;
  };
  const getPrimaryConstraintsMinValue = (str) => {
    const pattern = /couponContext\.cart\.totalSellingPrice >= (\d+|'[^']*')/;
    const match = str.match(pattern);
    const firstValue = match ? Number(match[1]) : null;
    return firstValue;
  };
  const buildConstraintMap = (constraints) => {
    return Object.entries(constraints).reduce((acc, [key, constraintName]) => {
      if (!key.startsWith('primaryConstraints')) return acc;

      const indexMatch = key.match(/\d+$/);
      const attrKey = `primaryConstAttr${indexMatch ? indexMatch[0] : ''}`;
      const attrArray = constraints[attrKey];

      if (Array.isArray(attrArray)) {
        acc[constraintName] = attrArray.map(({ value }) => value);
      }

      return acc;
    }, {});
  };
  function extractSchemeConstraints(data) {
    const schemeConstraintsObj = {};
    Object.keys(data).forEach((key) => {
      if (key.startsWith('andAttribute')) {
        const index = key?.replace('andAttribute', '');
        const correspondingValueKey = `andValue${index}`;
        if (data[correspondingValueKey]) {
          schemeConstraintsObj[data[key]] = Number(data[correspondingValueKey]);
        }
      }
    });

    return schemeConstraintsObj;
  }
  const onFormSubmit = async (data) => {
    const schemeConstObj1 = extractSchemeConstraints(data);
    const schemeConstDatesObj = {
      fromDate: data?.constraintsForm,
      toDate: data?.constraintsTill,
    };
    const mergedSchemeConstrints = {
      ...schemeConstObj1,
      ...schemeConstDatesObj,
    };
    const body = {
      isVoucher: formType === 'voucher',
      description: data?.couponDescription,
      primaryConstraints: {
        ...buildConstraintMap(data),
        mobile:
          getPrimaryConstraintsMobile(data?.ruleConfig.replace(/,/g, '')) || '',
      },
      schemeConstraints:
        Object.keys(mergedSchemeConstrints)?.length > 0
          ? mergedSchemeConstrints
          : null,

      cartConstraints: {
        [`isAll${data?.cartConstraints}Included`]: data?.isCartConstAttr,
        [data?.cartConstraints]: data?.cartConstAttr?.map((ele) => ele?.value),
      },

      constraints: {
        validFrom: new Date(data?.validFrom).getTime(),
        validTill: new Date(data?.validTill).getTime(),
        maxUses: Number(data?.maxUses),
        minValue: getPrimaryConstraintsMinValue(
          data?.ruleConfig.replace(/,/g, '')
        ),
      },

      discount: data?.discVal ? Number(data?.discVal) : null,
      autoApply: data?.autoApply === 'true',
      freeSkus: inputValues,
      discountType: data?.discType && data?.discVal ? data?.discType : null,
      ruleConfig: {
        condition: data?.ruleConfig.replace(/,/g, ''),
      },
    };
    try {
      const res = await FetchApi(
        CREATE_COUPON,
        'POST',
        {
          Authorization: `Bearer ${cookies?.token}`,
          orgId: cookies?.orgId || '',
        },
        body
      );
      if (res?.payload) {
        couponQueryClient.invalidateQueries();
        toggleModal();
        reset();
        toast.success(
          `A new ${formType === 'voucher' ? 'Voucher' : 'Promocode'} ${
            res?.payload?.code
          } is  created.`
        );
      }
    } catch (error) {}
  };

  const onCopyFormSubmit = async (data) => {
    return;
    const body = {
      description: data?.couponDescriptionCopy,
      primaryConstraints: editPromoDetails?.primaryConstraints,
      cartConstraints:
        data?.promocodeTypeCopy === 'COUPON'
          ? editPromoDetails?.cartConstraints
          : null,
      schemeConstraints: {
        fromDate: data?.constraintsFormCopy || null,
        toDate: data?.constraintsTillCopy || null,
        totalOrders: editPromoDetails?.schemeConstraints?.totalOrders || null,
        minOrderValue:
          editPromoDetails?.schemeConstraints?.minOrderValue || null,
        totalOrdersValue:
          editPromoDetails?.schemeConstraints?.totalOrdersValue || null,
      },

      constraints: {
        validFrom: new Date(data?.validFromCopy).getTime(),
        validTill: new Date(data?.validTillCopy).getTime(),
        maxUses:
          data?.promocodeTypeCopy === 'COUPON'
            ? Number(data?.maxUsesCopy)
            : null,
        minValue:
          data?.promocodeTypeCopy === 'COUPON'
            ? getPrimaryConstraintsMinValue(
                data?.conditionCopy?.replace(/,/g, '')
              )
            : null,
      },

      discount:
        data?.promocodeTypeCopy === 'COUPON'
          ? editPromoDetails?.discount
          : null,
      autoApply:
        data?.promocodeTypeCopy === 'COUPON'
          ? Boolean(data?.autoApplyCopy)
          : false,
      isScheme: data?.promocodeTypeCopy !== 'COUPON',
      freeSkus: editPromoDetails?.freeSkus,
      discountType:
        data?.promocodeTypeCopy === 'COUPON'
          ? editPromoDetails?.discountType
          : null,
      ruleConfig: {
        condition: data?.conditionCopy,
        action: data?.actionCopy,
      },
    };

    try {
      const res = await FetchApi(
        CREATE_COUPON,
        'POST',
        {
          Authorization: `Bearer ${cookies?.token}`,
          orgId: cookies?.orgId || '',
        },
        body
      );
      if (res?.payload) {
        couponQueryClient.invalidateQueries();
        toggleEditModal();
        toast.success(
          `A copy of (${editPromoDetails?.id} is created with new code ${res?.payload?.code}`
        );
      }
    } catch (error) {}
  };

  const getVal = getValues();
  const getCouponContext = async () => {
    const res = await FetchApi(GET_COUPON_CONTEXT, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      orgId: cookies?.orgId || '',
    });

    if (res?.payload) {
      const couponContexts = res?.payload?.map((ele) => {
        return { label: ele, value: ele };
      });
      const andContext = createAndPromocode.find(
        (ele) => ele?.id === 'andContext'
      );
      andContext.selectProps = couponContexts;
    }
  };
  const {
    isLoading: couponContextLoading,
    isFetching: isCouponContextFetching,
  } = useFetch({
    name: ['getCouponContext'],
    fn: () => getCouponContext(),
  });
  const getCouponContextAttribute = async () => {
    const res = await FetchApi(GET_COUPON_CONTEXT_ATT, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      orgId: cookies?.orgId || '',
    });

    if (res?.payload) {
      const cartAttribute = res?.payload?.Cart?.map((ele) => {
        return { label: ele, value: ele };
      });
      const userAttribute = res?.payload?.User?.map((ele) => {
        return { label: ele, value: ele };
      });
      const schemeAttribute = res?.payload?.Scheme?.map((ele) => {
        return { label: ele, value: ele };
      });
      const userSummaryAttribute = res?.payload?.['User Summary']?.map(
        (ele) => {
          return { label: ele, value: ele };
        }
      );

      return {
        cartAttribute,
        userAttribute,
        userSummaryAttribute,
        schemeAttribute,
      };
    }
  };
  const {
    data: couponContextAttribute,
    isLoading: couponContextAttributeLoading,
    isFetching: isCouponContextAttributeFetching,
  } = useFetch({
    name: ['getCouponContextAttribute'],
    fn: () => getCouponContextAttribute(),
  });

  // fetching primaryConstraints list
  const getprimaryConstraints = async () => {
    const res = await FetchApi(GET_PRIMARY_CONSTRAINTS, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      orgId: cookies?.orgId || '',
    });

    if (res?.payload) {
      const constriants = res?.payload.map((ele) => ({
        label: ele,
        value: ele,
      }));

      const targetObj = primaryConstraintsForm[0].form.find(
        (ele) => ele?.id === 'primaryConstraints'
      );

      targetObj.selectProps = constriants;
    }
  };
  useFetch({
    name: ['getprimaryConstraints', primaryConstraintsForm],
    fn: () => getprimaryConstraints(),
  });

  // fetching primary constraints attributes

  const getPrimaryConstraintsAttribute = async () => {
    const res = await FetchApi(GET_PRIMARY_CONSTRAINTS_ATTRIBUTES, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      orgId: cookies?.orgId || '',
    });

    if (res?.payload) {
      const hubAttribute = res?.payload?.hub?.map((ele) => {
        return { label: ele?.companyName, value: ele?.id };
      });
      const channelTypeAttribute = res?.payload?.channelType?.map((ele) => {
        return { label: ele, value: ele };
      });
      const shopTypeAttribute = res?.payload?.shopType.map((ele) => {
        return { label: ele?.name, value: ele?.value };
      });
      const retailerTypeAttribute = res?.payload?.retailerType.map((ele) => {
        return { label: ele?.name, value: ele?.value };
      });

      return {
        hubAttribute,
        channelTypeAttribute,
        shopTypeAttribute,
        retailerTypeAttribute,
      };
    }
  };
  const {
    data: primaryConstraintsAttribute,
    isLoading: isLoadingPrimaryConstraintsAttribute,
    isFetching: isFetchingPrimaryConstraintsAttribute,
    isError: isErrorPrimaryConstraintsAttribute,
  } = useFetch({
    name: ['getPrimaryConstraintsAttribute'],
    fn: () => getPrimaryConstraintsAttribute(),
  });

  // fetching cart constraints list

  const getCartConstraints = async () => {
    const res = await FetchApi(GET_CART_CONSTRAINTS, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      orgId: cookies?.orgId || '',
    });

    if (res?.payload) {
      const constraints = res.payload
        .filter((option) => !option.startsWith('is'))
        .map((option) => ({
          label: option,
          value: option,
        }));

      const targetObj = CreateCartConstraints.find(
        (ele) => ele?.id === 'cartConstraints'
      );
      targetObj.selectProps = constraints;
    }
  };
  useFetch({
    name: ['getCartConstraints'],
    fn: () => getCartConstraints(),
  });

  // fetching cart constraints attributes
  const getCartConstraintsAttribute = async (hubList: any) => {
    if (!isPrimaryConstraintsDone) return;

    const res = await FetchApi(GET_CART_CONSTRAINTS_ATTRIBUTES, 'GET', {
      Authorization: `Bearer ${cookies?.token}`,
      orgId: cookies?.orgId || '',
    });

    if (res?.payload) {
      setOpenCartContraints(true);
      const productCategoryAttr = res?.payload?.productCategory?.map((ele) => {
        return { label: ele, value: ele };
      });
      const productBrandAttr = res?.payload?.productBrand?.map((ele) => {
        return { label: ele, value: ele };
      });
      const skuAttr = res?.payload?.sku?.map((ele) => {
        return { label: `${ele?.name} |${ele?.sku}`, value: ele?.sku };
      });
      setSkuOptions(skuAttr);
      return {
        productCategoryAttr,
        productBrandAttr,
        skuAttr,
      };
    }
  };

  const {
    data: cartConstraintsAttribute,
    isLoading: isLoadingCartConstraintsAttribute,
    isFetching: isFetchingCartConstraintsAttribute,
    isError: isErrorCartConstraintsAttribute,
  } = useFetch({
    name: ['getCartConstraintsAttribute', primaryHubList],
    fn: () => getCartConstraintsAttribute(primaryHubList),
  });
  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // setPromoForm(createPromoCode);
    // setAndForm([
    //   createAndPromocode?.map((ele) => {
    //     if (ele?.id.includes('andContext')) {
    //       return {
    //         ...ele,
    //         selectProps: couponContextValues?.filter(
    //           (item) => item?.value !== 'Scheme'
    //         ),
    //       };
    //     }
    //     return ele;
    //   }),
    // ]);

    setStateData({
      ...stateData,
      [e.target!.id]: e!.target!.value,
    });
  };

  const handleOnCopyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCopyPromocodeStateData({
      ...copyPromocodeStateData,
      [e.target!.id]: e!.target!.value,
    });
  };
  useEffect(() => {
    if (stateData) {
      Object.entries(stateData).forEach(([name, value]: any) =>
        setValue(name, value)
      );
    }
  }, [setValue, stateData]);
  useEffect(() => {
    if (stateData) {
      Object.entries(copyPromocodeStateData).forEach(([name, value]: any) =>
        setValue(name, value)
      );
    }
  }, [copyPromocodeStateData]);

  useEffect(() => {
    if (stateSkuActionData) {
      Object.entries(stateSkuActionData).forEach(([name, value]: any) =>
        setValue(name, value)
      );
    }
  }, [stateSkuActionData]);
  useEffect(() => {
    if (stateData) {
      Object.entries(stateDataForCartConst).forEach(([name, value]: any) =>
        setValue(name, value)
      );
    }
  }, [stateDataForCartConst]);
  // useEffect(() => {
  //   if (stateAction) {
  //     Object.entries(stateAction).forEach(([name, value]: any) =>
  //       setValue(name, value)
  //     );
  //   }
  // }, [setValue, stateAction]);

  useEffect(() => {
    if (ruleConfigState) {
      Object.entries(ruleConfigState).forEach(([name, value]: any) =>
        setValue(name, value)
      );
    }
  }, [ruleConfigState, getValues]);

  const findCorrespondingKey = (key) => {
    const index = key.match(/\d+/); // Extract the number from the key
    if (!index) return 'primaryConstAttr'; // Return null if no index found
    const correspondingKey = `${key.replace(/\d+$/, '')}Attr${index}`;
    const correspondingKeyWithoutConstraints = correspondingKey.replace(
      'Constraints',
      'Const'
    );
    return correspondingKeyWithoutConstraints;
  };

  const handlePrimaryConstChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    ele
  ) => {
    const primaryConstraintsPattern = /primaryConstraints/;
    if (primaryConstraintsPattern.test(e.target.id)) {
      if (findCorrespondingKey(e.target.id)) {
        setValue(findCorrespondingKey(e.target.id), []);
      }
    }

    // setValue('primaryConstAttr',[])

    const primaryConstraintsObject = ele?.form.find((item) =>
      item.id.startsWith('primaryConstraints')
    )?.id;
    const primaryConstattr = ele?.form.find((item) =>
      item.id.startsWith('primaryConstAttr')
    );
    const primaryConstattrId = ele?.form.find((item) =>
      item.id.startsWith('primaryConstAttr')
    )?.id;
    if (e!.target!.id === primaryConstraintsObject) {
      if (e!.target!.value === 'state') {
        primaryConstattr.selectProps = indianStates;
      }
      if (e!.target!.value === 'city') {
        primaryConstattr.selectProps = indianCities;
      }
      if (e!.target!.value === '') {
        primaryConstattr.inputType = 'text';
      }
      if (e!.target!.value === 'retailerType') {
        primaryConstattr.selectProps =
          primaryConstraintsAttribute?.retailerTypeAttribute;
      }

      setStateDataForPrimaryConst({
        ...stateDataForPrimaryConst,
        [e.target!.id]: e!.target!.value,
      });

      return;
    }
    if (e.target.id === primaryConstattrId) {
      setStateDataForPrimaryConst({
        ...stateDataForPrimaryConst,
        [e.target.id]: e.target.value,
        primaryConstAttr: getVal?.primaryConstattrId,
      });
    }
  };
  console.log(stateDataForCartConst);
  const handleCartConstChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    formEle
  ) => {
    const cartConstraintsPattern = /cartConstraints/;

    if (cartConstraintsPattern.test(e.target.id)) {
      setValue('cartConstAttr', []);
      // setValue('isCartConstAttr', false);
    }

    if (e.target.type === 'checkbox') {
      setStateDataForCartConst({
        ...stateDataForCartConst,
        [e.target.id]: !!e.target.checked,
        cartConstAttr: getVal?.cartConstattrId,
      });
    }
    const cartConstraintsObject = formEle.find((item) =>
      item.id.startsWith('cartConstraints')
    )?.id;
    const cartConstattr = formEle.find((item) =>
      item.id.startsWith('cartConstAttr')
    );
    const cartConstattrId = formEle.find((item) =>
      item.id.startsWith('cartConstAttr')
    )?.id;
    if (e!.target!.id === cartConstraintsObject) {
      if (e!.target!.value === 'productBrand') {
        cartConstattr.selectProps = cartConstraintsAttribute?.productBrandAttr;
      }
      if (e!.target!.value === 'productCategory') {
        cartConstattr.selectProps =
          cartConstraintsAttribute?.productCategoryAttr;
      }
      if (e!.target!.value === 'sku') {
        cartConstattr.selectProps = cartConstraintsAttribute?.skuAttr;
      }
      setStateDataForCartConst({
        ...stateDataForCartConst,
        [e.target!.id]: e!.target!.value,
      });
      return;
    }
    if (e.target.id === cartConstattrId) {
      setStateDataForCartConst({
        ...stateDataForCartConst,
        [e.target.id]: e.target.value,
        cartConstAttr: getVal?.cartConstattrId,
      });
    }
  };

  // and stateData

  const handleAndOnChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    formEle
  ) => {
    setAndObj({ ...andObj, [e.target.id]: e.target.value });
    const contextObject = formEle.find((item) =>
      item.id.startsWith('andContext')
    )?.id;
    const andAttribute = formEle.find((item) =>
      item.id.startsWith('andAttribute')
    );
    const andAttributeId = formEle.find((item) =>
      item.id.startsWith('andAttribute')
    )?.id;
    const andOperatorId = formEle.find((item) =>
      item.id.startsWith('andOperator')
    )?.id;
    const andValueId = formEle.find((item) =>
      item.id.startsWith('andValue')
    )?.id;

    if (e.target!.id === contextObject) {
      if (e!.target!.value === 'Cart') {
        andAttribute.selectProps = couponContextAttribute?.cartAttribute;
        const cartOprator = formEle?.map((ele) => {
          if (ele?.id.includes('andOperator')) {
            return {
              ...ele,
              selectProps: [{ label: 'Greater Than Equal', value: '>=' }],
            };
          }
          return ele;
        });
        setAndForm(
          andForm?.map((ele) => {
            if (ele[0]?.id === formEle[0]?.id) {
              return cartOprator;
            }
            return ele;
          })
        );
      }
      if (e!.target!.value === 'User') {
        andAttribute.selectProps = couponContextAttribute?.userAttribute;
        const userOprator = formEle?.map((ele) => {
          if (ele?.id.includes('andOperator')) {
            return {
              ...ele,
              selectProps: [{ label: 'Equal To', value: '==' }],
            };
          }
          return ele;
        });
        setAndForm(
          andForm?.map((ele) => {
            if (ele[0]?.id === formEle[0]?.id) {
              return userOprator;
            }
            return ele;
          })
        );
      }
      if (e!.target!.value === 'userSummary') {
        andAttribute.selectProps = couponContextAttribute?.userSummaryAttribute;
      }
      if (e!.target!.value === 'Scheme') {
        andAttribute.selectProps = couponContextAttribute?.schemeAttribute;
        const schemeOprator = formEle?.map((ele) => {
          if (ele?.id.includes('andOperator')) {
            return {
              ...ele,
              selectProps: [
                { label: 'Greater Than Equal', value: '>=' },
                { label: 'Equal to', value: '==' },
              ],
            };
          }
          return ele;
        });
        setAndForm(
          andForm?.map((ele) => {
            if (ele[0]?.id === formEle[0]?.id) {
              return schemeOprator;
            }
            return ele;
          })
        );
      }
      setAndStateData({
        ...stateAndData,
        [andAttributeId]: '',
        [e.target!.id]: e!.target!.value,
      });
      return;
    }
    if (e.target!.id === andAttributeId) {
      setAndStateData({
        ...stateAndData,
        [andOperatorId]: '',
        [e.target!.id]: e!.target!.value,
      });
      return;
    }
    if (e.target!.id === andOperatorId) {
      setAndStateData({
        ...stateAndData,
        [andValueId]: '',
        [e.target!.id]: e!.target!.value,
      });
      return;
    }
    setAndStateData({ ...stateAndData, [e.target!.id]: e!.target!.value });
  };

  useEffect(() => {
    if (stateAndData) {
      Object.entries(stateAndData).forEach(([name, value]: any) =>
        setValue(name, value)
      );
    }
  }, [setValue, stateAndData]);

  // function to change ids
  function modifyIdsInArray(array, replacements) {
    return array.map((item) => {
      const modifiedItem = {
        ...item,
      };

      for (const [oldId, newId] of replacements) {
        // Update the id property
        if (modifiedItem.id === oldId) {
          modifiedItem.id = newId;
        }

        // Update the disabelFields property
        if (
          modifiedItem.disabelFields &&
          modifiedItem.disabelFields.includes(oldId)
        ) {
          modifiedItem.disabelFields = modifiedItem.disabelFields.map((field) =>
            field === oldId ? newId : field
          );
        }

        // Update the validateFeild property
        if (
          modifiedItem.validateFeild &&
          modifiedItem.validateFeild.includes(oldId)
        ) {
          modifiedItem.validateFeild = modifiedItem.validateFeild.map((field) =>
            field === oldId ? newId : field
          );
        }

        // Update the validateValueFeild property
        if (
          modifiedItem.validateValueFeild &&
          modifiedItem.validateValueFeild.includes(oldId)
        ) {
          modifiedItem.validateValueFeild = modifiedItem.validateValueFeild.map(
            (field) => (field === oldId ? newId : field)
          );
        }
      }

      return modifiedItem;
    });
  }
  const handlerAddAndOr = (type: string, ind: number) => {
    setDisableLastRow(false);

    let maxNumber = -Infinity;
    andForm.forEach((row) => {
      row?.forEach((obj) => {
        const { id } = obj;
        const match = id?.match(/\d+$/);

        if (match) {
          const number = parseInt(match[0], 10);
          if (!isNaN(number) && number > maxNumber) {
            maxNumber = number;
          }
        }
      });
    });

    if (type === 'AND') {
      const nextIndex = maxNumber === -Infinity ? 0 : maxNumber + 1;

      const replacements = [
        ['andContext', `andContext${nextIndex}`],
        ['andAttribute', `andAttribute${nextIndex}`],
        ['andOperator', `andOperator${nextIndex}`],
        ['andValue', `andValue${nextIndex}`],
      ];

      if (Object.keys(andObj).length > 0) {
        setAndArr([...andArr, andObj]);
      }

      setAndObj({});
      const copyAndForm = [...andForm[0]];
      const modifiedArray = modifyIdsInArray(copyAndForm, replacements);
      setAndForm([...andForm, modifiedArray]);
      const newState = { ...StateDataForAnd };
      for (const ele in newState) {
        newState[`${ele}${nextIndex}`] = '';
      }
      setAndStateData({ ...newState, ...stateAndData });
    }
  };

  const handleDone = (type: string, ind: number) => {
    if (type === 'AND' && Object.keys(andObj).length > 0) {
      setAndArr([...andArr, andObj]);
      setAndObj({});
    }
    setDisableAndForm(true);
    setShowAction(true);
  };

  const convertToLogicalExpressionAnd = () => {
    const arrOfConditionStrings = andArr.map((ele, index) => {
      const contextKey = `andContext${index - 1}`;
      const attributeKey = `andAttribute${index - 1}`;
      const operatorKey = `andOperator${index - 1}`;
      const valueKey = `andValue${index - 1}`;

      const contextValue = ele[contextKey] || ele.andContext;
      const attributeValue = ele[attributeKey] || ele.andAttribute;
      const operatorValue = ele[operatorKey] || ele.andOperator;

      const valueValue =
        attributeValue === 'mobile'
          ? ele[valueKey] !== undefined
            ? `"${ele[valueKey]}"`
            : `"${ele.andValue}"`
          : ele[valueKey] ?? ele.andValue;

      const ruleConfigArray =
        index === 0
          ? `couponContext.${contextValue?.toLowerCase()}.${attributeValue} ${operatorValue} ${valueValue}`
          : ` && couponContext.${contextValue?.toLowerCase()}.${attributeValue} ${operatorValue} ${valueValue}`;
      return ruleConfigArray;
    });
    return arrOfConditionStrings;
  };

  useEffect(() => {
    const logicalExpressionAnd = convertToLogicalExpressionAnd();

    const combinedExpression = `${logicalExpressionAnd}`;

    if (logicalExpressionAnd.length > 0) {
      setRuleConfigState({ ruleConfig: combinedExpression });
    }
  }, [andArr]);

  const filterSelectProps = (data, filterObj) => {
    return data?.map((item) => {
      if (item?.selectProps) {
        item.selectProps = item?.selectProps?.filter(
          (prop) => !Object.values(filterObj).includes(prop?.value)
        );
      }
      return item;
    });
  };

  // Appending primary constraints form
  const handlePrimaryConstButtonClick = (type: string, ind: number, form) => {
    if (type === 'primary') {
      const replacements = [
        ['primaryConstraints', `primaryConstraints${ind}`],
        ['primaryConstAttr', `primaryConstAttr${ind}`],
      ];
      const copyPrimaryConstForm = [...CreatePrimaryConstraints];

      const modifiedArray = modifyIdsInArray(
        copyPrimaryConstForm,
        replacements
      );

      const filterProps = filterSelectProps(
        modifiedArray,
        stateDataForPrimaryConst
      );

      setPrimaryConstraintsForm([
        ...form,
        { done: false, count: ind, form: filterProps },
      ]);
      const newState = { ...stateDataForPrimaryConst };
      for (const ele in PrimaryConstStateData) {
        newState[ele + ind] = '';
      }

      setStateDataForPrimaryConst({ ...newState, ...stateDataForPrimaryConst });
    }

    // if (type === 'cart') {
    //   const replacements = [
    //     ['cartConstraints', `cartConstraints${ind}`],
    //     ['cartConstAttr', `cartConstAttr${ind}`],
    //     ['isCartConstAttr', `isCartConstAttr${ind}`],
    //   ];
    //   const copyCartConstForm = [...CreateCartConstraints];

    //   const modifiedArray = modifyIdsInArray(copyCartConstForm, replacements);
    //   const filterProps = filterSelectProps(
    //     modifiedArray,
    //     stateDataForCartConst
    //   );
    //   setCartConstraintsForm([
    //     ...form,
    //     { done: false, count: ind, form: filterProps },
    //   ]);
    //   const newState = { ...stateDataForCartConst };
    //   for (const ele in CartConstStateData) {
    //     newState[ele + ind] = '';
    //   }
    //   setStateDataForCartConst({ ...newState, ...stateDataForCartConst });
    // }
  };

  const handlePrimaryConstButtonRemove = (countId) => {
    const filteredForm = primaryConstraintsForm?.filter(
      (ele) => ele?.count !== countId
    );
    setPrimaryConstraintsForm(filteredForm);
    for (const key in stateDataForPrimaryConst) {
      if (key.endsWith(countId)) {
        delete stateDataForPrimaryConst[key];
      }
    }
  };
  const handleRemoveAndForm = (ind) => {
    if (ind !== 0) {
      setDisableAndForm(false);
      setDisableLastRow(true);
      const removeInd = ind - 1;
      const filteredAndForm = andForm.filter(
        (subArr) => !subArr.some((obj) => obj.id.endsWith(removeInd.toString()))
      );
      setAndForm(filteredAndForm);
      setAndObj({});
      const filteredAndArr = andArr?.filter((obj) =>
        Object.keys(obj).every((key) => !key.endsWith(removeInd.toString()))
      );
      if (filteredAndArr?.length > 0) {
        setAndArr(filteredAndArr);
      }
      const newObj = Object.keys(stateAndData)
        .filter((key) => !key.endsWith(`${ind - 1}`))
        .reduce((obj, key) => {
          obj[key] = stateAndData[key];
          return obj;
        }, {});

      setAndStateData(newObj);
    }
    if (ind === 0) {
      setDisableAndForm(false);
      setDisableLastRow(false);
      setAndStateData(StateDataForAnd);
      setAndArr([]);
      setAndObj({});
      setRuleConfigState(simpleRuleState);
    }
  };
  // useEffect(() => {
  //   if (stateData?.promocodeType === 'COUPON') {
  //     setStateAction({
  //       ...stateAction,
  //       offerType: 'discount',
  //     });
  //   }
  //   if (stateData.promocodeType === 'SCHEME') {
  //     setStateSkuActionData({
  //       ...stateSkuActionData,
  //       offerSkuType: 'freeSkus',
  //     });
  //     setIsSchemeState(true);
  //   }
  // }, [stateData.promocodeType]);
  const handleActionOnChange = (e) => {
    // setStateAction({
    //   ...stateAction,
    //   [e.target!.id]: e!.target!.value,
    // });
    if (e.target.id === 'offerSkuType') {
      setStateSkuActionData(stateSkuAction);
    }
    setStateSkuActionData({
      ...stateSkuActionData,
      [e.target!.id]: e!.target!.value,
    });
  };
  const deleteHandler = async () => {
    setPromoLoader(true);
    try {
      const res = await FetchApi(`${DELETE_COUPON}/${feidlId}`, 'DELETE', {
        Authorization: `Bearer ${cookies?.token}`,
        orgId: cookies?.orgId || '',
      });
      if (res?.payload) {
        setDeleteModal(false);
        couponQueryClient.invalidateQueries();
        toast.success(`Coupon ${res?.payload?.id} deleted successfully`);
      }
    } catch (error) {
    } finally {
      setPromoLoader(false);
    }
  };
  // useEffect(() => {
  //   setStateAction({ ...stateAction, discount: '' });
  //   clearErrors('discount');
  // }, [stateAction?.discountType]);

  // const removePrimaryFields = (type, index) => {
  //   if (type === 'primary') {
  //     const primaryStatedataCopy = { ...stateDataForPrimaryConst };

  //     delete primaryStatedataCopy[`primaryConstraints${index}`];
  //     delete primaryStatedataCopy[`primaryConstAttr${index}`];

  //     setStateDataForPrimaryConst(primaryStatedataCopy);

  //     setPrimaryConstraintsForm(
  //       primaryConstraintsForm.filter((_, i) => i !== index)
  //     );
  //   } else {
  //     const primaryStatedataCopy = { ...stateDataForCartConst };

  //     delete primaryStatedataCopy[`isCartConstAttr${index}`];
  //     delete primaryStatedataCopy[`cartConstraints${index}`];

  //     setStateDataForCartConst(primaryStatedataCopy);

  //     setCartConstraintsForm(cartConstraintsForm.filter((_, i) => i !== index));
  //   }
  // };

  const handleFilterChange = (e) => {
    setSelectedFilter(e.target.value);
  };
  useEffect(() => {
    if (actionAddButton) return;
    if (stateSkuActionData?.offerSkuType === 'cart') {
      setNewActionForm([
        {
          level: 0,
          form: newActionConst?.filter(
            (ele) => !['applicable', 'actionSku']?.includes(ele?.id)
          ),
        },
      ]);
    }
    if (
      stateSkuActionData?.offerSkuType === 'item' &&
      !stateSkuActionData?.applicable
    ) {
      setNewActionForm([
        {
          level: 0,
          form: newActionConst?.filter((ele) =>
            ['offerSkuType', 'applicable']?.includes(ele?.id)
          ),
        },
      ]);
    }
    if (
      stateSkuActionData?.offerSkuType === 'item' &&
      stateSkuActionData?.applicable === 'all'
    ) {
      setNewActionForm([
        {
          level: 0,
          form: newActionConst?.filter((ele) => ele?.id !== 'actionSku'),
        },
      ]);
    }
    if (
      stateSkuActionData?.offerSkuType === 'item' &&
      stateSkuActionData?.applicable === 'sku'
    ) {
      setNewActionForm([{ level: 0, form: newActionConst }]);
      setActionAddButton(0);
    } else {
      setActionAddButton(null);
    }
    if (stateSkuActionData?.offerSkuType === 'freeSku') {
      setNewActionForm([
        {
          level: 0,
          form: newActionConst?.filter((ele) =>
            ['offerSkuType']?.includes(ele?.id)
          ),
        },
      ]);
      setActionSkuSelection(true);
    } else {
      setActionSkuSelection(false);
    }
  }, [stateSkuActionData]);
  useEffect(() => {
    setStateSkuActionData({
      ...stateSkuAction,
      offerSkuType: stateSkuActionData?.offerSkuType,
    });
    setSelectedOptions([]);
    setInputValues({});
  }, [watch('offerSkuType')]);

  const onActionAdd = (level) => {
    setActionAddButton((prev) => prev + 1);
    setNewActionForm((prevForm) => {
      const nextLevel = level + 1;
      const updatedPrevForm = prevForm.map((formObj) => {
        const updatedForm = formObj.form.map((item) => {
          if (item?.id === 'applicable' || item?.id === 'offerSkuType') {
            return { ...item, disabled: true };
          }
          return item;
        });
        return { ...formObj, form: updatedForm };
      });
      const updatedNewActionConst = newActionConst.map((item) => ({
        ...item,
        id: `${item.id}_${nextLevel}`,
        disabled: !!(
          item?.id?.startsWith('applicable') ||
          item?.id?.startsWith('offerSkuType')
        ),
      }));

      return [
        ...updatedPrevForm,
        { level: nextLevel, form: updatedNewActionConst },
      ];
    });
    const newStates = Object.keys(stateSkuAction).reduce((acc, key) => {
      acc[`${key}_${level + 1}`] = stateSkuAction[key];
      return acc;
    }, {});
    newStates[`applicable_${level + 1}`] = stateSkuActionData?.applicable;
    newStates[`offerSkuType_${level + 1}`] = stateSkuActionData?.offerSkuType;
    setStateSkuActionData((prev) => ({
      ...prev,
      ...newStates,
    }));
  };
  const onActionRemove = (levelToRemove) => {
    setNewActionForm((prevForm) =>
      prevForm.filter((formObj) => formObj.level !== levelToRemove)
    );

    setStateSkuActionData((prevData) => {
      const updatedData = { ...prevData };

      Object.keys(updatedData).forEach((key) => {
        if (key.endsWith(`_${levelToRemove}`)) {
          delete updatedData[key];
        }
      });

      return updatedData;
    });

    setActionAddButton(newActionForm?.length - 1);
  };

  const getHubList = () => {
    const entry = Object.entries(getVal).find(
      ([key, value]) => key.startsWith('primaryConstraints') && value === 'hub'
    );

    const digit = entry ? entry[0].replace(/\D+/g, '') : null;
    const primaryConstAttrValues = getVal[`primaryConstAttr${digit}`]
      ?.map((ele) => ele?.value)
      ?.join();
    setPrimaryHubList(primaryConstAttrValues || '');
    setIsPrimaryConstraintsDone(true);
    setOpenCartContraints(true);
  };
  const promocodeLoading =
    couponContextLoading ||
    isCouponContextFetching ||
    couponContextAttributeLoading ||
    isCouponContextAttributeFetching;
  return (
    <>
      <div className={`flex flex-wrap justify-end gap-4 pr-6`}>
        {router?.pathname === '/promocode' && (
          <Button
            btnName="Create Promocode"
            btnType="primary"
            onClick={toggleModal}
            className="!w-fit !rounded-md !px-4"
          />
        )}

        {router?.pathname === '/vouchers' && (
          <Button
            btnName="Create Voucher"
            btnType="primary"
            onClick={() => {
              setFormType('voucher');
              toggleModal();
            }}
            className="!w-fit !rounded-md !px-4"
          />
        )}
      </div>

      <Table
        searchPlaceholder={'Search by Code,	Description....'}
        columns={columnData}
        data={promoData?.payload?.content || ['']}
        setPageIndex={setPageIndex}
        loading={ispromoDataFetching || promoDataLoading}
        isError={isErrorpromoData}
        manualPage={pageIndex}
        pageCount={promoData?.payload?.totalPages}
        totalElements={promoData?.payload?.totalElements}
        numberOfElements={promoData?.payload?.numberOfElements}
        searchHandle={searchHandle}
        selectedData={enteries}
        setSelectedData={setEnteries}
        totalData={promoData?.payload}
        filterOptions={filterOptions}
        isFilter={true}
        handleFilterChange={handleFilterChange}
        selectedFilter={selectedFilter}
      />
      {/* {voucherModal && (
        <CreateProduct
              setModal={toggleVoucherModal}
              refetchProductData={refetchPromocodes}
            />
      )} */}

      {modal && (
        <DirectorDetailsModal
          onClose={() => {
            toggleModal;
            setFormType('');
          }}
          className={
            'max-w-[95vw] p-8  sm:h-[95vh] sm:max-h-[95vh] sm:w-[95vw]'
          }
        >
          <div className="rounded-t-xl bg-white-0">
            <div className="mb-5 flex items-start justify-between gap-24 border-b-2">
              <div className="flex flex-col gap-2">
                <h1 className="text-2xl font-medium text-black-1000">
                  Add Promocode
                </h1>
              </div>
              <Image
                src={CrossIcon}
                alt="CrossIcon"
                className="cursor-pointer"
                onClick={toggleModal}
              />
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (Object.keys(errors).length === 0) {
                  handleSubmit(onFormSubmit)(e);
                }
              }}
            >
              <div className="flex gap-4">
                <div className="w-full basis-3/4">
                  <div className="my-2">
                    <div className="grid grid-cols-12 gap-x-4">
                      <MultiFormWrapper
                        formObject={createPromoCode}
                        onChange={handleOnChange}
                        stateData={stateData}
                        errors={errors}
                        register={register}
                        getValues={getValues}
                      />
                    </div>
                  </div>
                  <div>
                    <div>
                      <header
                        className={`mb-4 mt-8 w-full  border-b-2 font-semibold`}
                      >
                        Primary Constraints
                      </header>
                      <div className="flex justify-between ">
                        <div className="w-full">
                          {primaryConstraintsForm?.map((ele, i) => {
                            return (
                              <div key={i} className="grid grid-cols-9 gap-x-2">
                                <MultiFormWrapper
                                  formObject={ele?.form}
                                  onChange={(e) =>
                                    handlePrimaryConstChange(e, ele)
                                  }
                                  stateData={stateDataForPrimaryConst}
                                  errors={errors}
                                  register={register}
                                  disable={
                                    isPrimaryConstraintsDone ||
                                    primaryConstraintsForm.length - 1 !== i
                                  }
                                  getValues={getValues}
                                  setValue={setValue}
                                  trigger={trigger}
                                  watch={watch}
                                  control={control}
                                  selectedStates={selectedStates}
                                  setSelectedStates={setSelectedStates}
                                  selectedCities={selectedCities}
                                  setSelectedCities={setSelectedCities}
                                />
                                <div className="col-span-1 flex items-center gap-2">
                                  {/* {primaryConstraintsForm.length - 1 === i && (
                                    <Button
                                      btnName={'+'}
                                      btnType={'primary'}
                                      type="button"
                                      className={
                                        '!mt-3 !rounded-md !px-3 !py-2'
                                      }
                                      disabled={
                                        isPrimaryConstraintsDone ||
                                        primaryConstraintsForm[0]?.form[0]
                                          ?.selectProps?.length ===
                                          primaryConstraintsForm?.length ||
                                        !stateDataForPrimaryConst[
                                          ele?.form[0]?.id
                                        ]
                                      }
                                      onClick={() => {
                                        const resetDone =
                                          primaryConstraintsForm?.map(
                                            (item) => {
                                              if (item?.count === ele?.count) {
                                                console.log(item);
                                                console.log(ele);
                                                const disabledCheck =
                                                  item.form.map(
                                                    (data, index) => {
                                                      if (index === 0) {
                                                        return {
                                                          ...data,
                                                        };
                                                      }
                                                      return data;
                                                    }
                                                  );
                                                return {
                                                  ...item,
                                                  form: disabledCheck,
                                                };
                                              }
                                              return item;
                                            }
                                          );
                                        // setPrimaryConstraintsForm(resetDone);
                                        handlePrimaryConstButtonClick(
                                          'primary',
                                          primaryCount + 1,
                                          resetDone
                                        );
                                        setPrimaryCount(primaryCount + 1);
                                      }}
                                    />
                                  )} */}

                                  {primaryConstraintsForm.length - 1 === i &&
                                    primaryConstraintsForm.length !== 1 && (
                                      <div>
                                        <Button
                                          btnName={'-'}
                                          btnType={'secondary'}
                                          type="button"
                                          className={
                                            '!mt-[10px] !w-auto !rounded-md !px-3 !py-2'
                                          }
                                          disabled={isPrimaryConstraintsDone}
                                          onClick={() =>
                                            handlePrimaryConstButtonRemove(
                                              ele?.count
                                            )
                                          }
                                        />
                                      </div>
                                    )}
                                  {primaryConstraintsForm.length - 1 === i && (
                                    <div className="flex w-full items-center gap-3">
                                      <Button
                                        btnName={'Done'}
                                        btnType={'primary'}
                                        type="button"
                                        className={
                                          '!mt-3 !w-auto !rounded-md !py-2'
                                        }
                                        disabled={isPrimaryConstraintsDone}
                                        onClick={getHubList}
                                      />

                                      <Button
                                        btnName={'Edit'}
                                        className={
                                          '!mt-3 !w-auto !rounded-md !py-2'
                                        }
                                        btnType={'primary'}
                                        type="button"
                                        disabled={!isPrimaryConstraintsDone}
                                        onClick={() => {
                                          setIsPrimaryConstraintsDone(false);
                                          setPrimaryHubList(null);
                                          // setValue('cartConstAttr', null)
                                          setStateDataForCartConst(
                                            CartConstStateData
                                          );
                                        }}
                                      />
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      {cartConstraintsAttribute && openCartContraints && (
                        <div className="w-full">
                          <header
                            className={`mb-4 mt-5 w-full  border-b-2 font-semibold`}
                          >
                            Secondary Constraints
                          </header>
                          {cartConstraintsForm?.map((ele, i) => {
                            return (
                              <div
                                key={i}
                                className="grid w-full grid-cols-7 gap-x-2"
                              >
                                <MultiFormWrapper
                                  formObject={ele?.form}
                                  onChange={(e) =>
                                    handleCartConstChange(e, ele?.form)
                                  }
                                  stateData={stateDataForCartConst}
                                  errors={errors}
                                  disable={ele?.done}
                                  isChecked={
                                    stateDataForCartConst?.isCartConstAttr
                                  }
                                  register={register}
                                  getValues={getValues}
                                  setValue={setValue}
                                  trigger={trigger}
                                  control={control}
                                  watch={watch}
                                />
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                    {cartConstraintsAttribute && openCartContraints && (
                      <>
                        <div>
                          <header
                            className={`mb-4 mt-8 w-full  border-b-2 font-semibold`}
                          >
                            Condition
                          </header>
                          {/* {stateData.promocodeType === 'SCHEME' && ( */}
                          <div className="mt-3 grid grid-cols-6 gap-x-4">
                            <MultiFormWrapper
                              formObject={constraintsValidityForm}
                              onChange={handleOnChange}
                              stateData={stateData}
                              errors={errors}
                              register={register}
                              getValues={getValues}
                            />
                          </div>
                          {/* // )} */}
                        </div>
                        <div>
                          {andForm?.map((ele, i) => {
                            const andValueId = ele?.find((item) =>
                              item?.id.startsWith('andValue')
                            )?.id;
                            const andVal = stateAndData[andValueId];

                            return (
                              <div
                                className="grid grid-cols-10 items-center gap-x-4"
                                key={i}
                              >
                                <MultiFormWrapper
                                  formObject={ele}
                                  onChange={(e) => handleAndOnChange(e, ele)}
                                  stateData={stateAndData}
                                  errors={errors}
                                  disable={
                                    andForm.length - 1 !== i ||
                                    disableAndform ||
                                    disableLastRow
                                  }
                                  register={register}
                                  getValues={getValues}
                                />

                                {andForm.length - 1 === i && (
                                  <div className="flex grow gap-2">
                                    <Button
                                      btnName={'+'}
                                      btnType={'primary'}
                                      type="button"
                                      disabled={!andVal || disableAndform}
                                      className={
                                        '!mt-[10px] !w-auto !rounded-md !py-2'
                                      }
                                      onClick={() => handlerAddAndOr('AND', i)}
                                    />
                                    <Button
                                      btnName="-"
                                      btnType="secondary"
                                      type="button"
                                      className={
                                        '!mt-[10px] !w-auto !rounded-md !py-2'
                                      }
                                      onClick={() => handleRemoveAndForm(i)}
                                    />
                                    <Button
                                      btnName={'Done'}
                                      btnType={'primary'}
                                      type="button"
                                      disabled={disableAndform || !andVal}
                                      className={
                                        '!mt-[10px] !w-auto !rounded-md !py-2'
                                      }
                                      onClick={() => handleDone('AND', i)}
                                    />
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </div>

                  {showAction && (
                    <div>
                      <header
                        className={`mb-4 mt-8 w-full border-b-2 font-semibold`}
                      >
                        Action
                      </header>
                      {newActionForm?.map((ele, i) => (
                        <div
                          className="grid grid-cols-12 items-center gap-x-4"
                          key={i}
                        >
                          <MultiFormWrapper
                            formObject={ele?.form}
                            onChange={(e) => handleActionOnChange(e)}
                            stateData={stateSkuActionData}
                            errors={errors}
                            register={register}
                            getValues={getValues}
                            setValue={setValue}
                            control={control}
                            trigger={trigger}
                          />
                          {getVal?.applicable === 'sku' && (
                            <div className="col-span-2 flex gap-3">
                              {i === newActionForm?.length - 1 && (
                                <Button
                                  btnName="+"
                                  btnType="primary"
                                  type="button"
                                  onClick={() => onActionAdd(ele?.level)}
                                  className="!mt-3 !rounded-md !p-2"
                                />
                              )}
                              <Button
                                btnName="-"
                                btnType="secondary"
                                type="button"
                                onClick={() => onActionRemove(ele?.level)}
                                className="!mt-3 !rounded-md !p-2"
                              />
                            </div>
                          )}
                        </div>
                      ))}

                      {actionSkuSelction && (
                        <div className="w-full">
                          <MultiSelect
                            placeholder={'Select Free SKUs...'}
                            setSelectedColumns={setSelectedOptions}
                            selectedColumns={selectedOptions}
                            setId={true}
                            columnData={cartConstraintsAttribute?.skuAttr || []}
                          />
                          <div className="mt-6">
                            {selectedOptions?.map((option) => (
                              <div key={option?.value}>
                                <label htmlFor={option?.value}>
                                  {option?.label}:{' '}
                                </label>
                                <input
                                  className="m-1 rounded border border-solid border-gray-0 p-2 outline-none placeholder:text-gray-0"
                                  type="number"
                                  required
                                  placeholder={'Enter quantity...'}
                                  id={option?.value}
                                  name={option?.value}
                                  value={inputValues[option?.value] || ''}
                                  onChange={(e) =>
                                    handleInputChange(e.target.value, option)
                                  }
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
                <div className="col-span-2 flex  basis-1/4 flex-col justify-between pt-2">
                  <textarea
                    placeholder="Rule config..."
                    value={ruleConfigState.ruleConfig.replace(/,/g, '')}
                    disabled
                    className="mt-5 h-full max-h-72 rounded border border-black-10 bg-white-0 p-2 align-middle text-sm text-black-10 outline-none"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <div className="mt-6 w-1/5">
                  <Button
                    disabled={!showAction}
                    type="submit"
                    btnName={'Publish'}
                    btnType={'primary'}
                    className="!rounded-md"
                  />
                </div>
              </div>
            </form>
          </div>
        </DirectorDetailsModal>
      )}
      {editModal && (
        <DirectorDetailsModal
          onClose={toggleEditModal}
          className={
            'max-w-[95vw] p-8  sm:h-[95vh] sm:max-h-[95vh] sm:w-[95vw]'
          }
        >
          <div className="rounded-t-xl bg-white-0">
            {promoLoader && (
              <div className="flex h-screen items-center justify-center">
                <Loader />
              </div>
            )}
            <div className="mb-5 flex items-start justify-between gap-24 border-b-2">
              <div className="flex flex-col gap-2">
                <h1 className="text-2xl font-medium text-black-1000">
                  Add Promocode
                </h1>
              </div>
              <Image
                src={CrossIcon}
                alt="CrossIcon"
                className="cursor-pointer"
                onClick={toggleEditModal}
              />
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (Object.keys(errors).length === 0) {
                  handleSubmit(onCopyFormSubmit)(e);
                }
              }}
            >
              <div className="grid grid-cols-6 gap-x-4">
                <MultiFormWrapper
                  formObject={copyForm}
                  onChange={handleOnCopyChange}
                  stateData={copyPromocodeStateData}
                  errors={errors}
                  register={register}
                  getValues={getValues}
                />
              </div>
              {/* {copyPromocodeStateData?.promocodeTypeCopy === 'SCHEME' && (
              <>
                <header
                  className={`mb-4 mt-8 w-full border-b-2 font-semibold `}
                >
                  Scheme Dates
                </header>
                <div className="grid grid-cols-6 gap-x-4">
                  <MultiFormWrapper
                    formObject={schemeDatesForm}
                    onChange={handleOnCopyChange}
                    stateData={copyPromocodeStateData}
                    errors={errors}
                    register={register}
                    getValues={getValues}
                  />
                </div>
              </>
            )} */}

              <header className={`mb-4 mt-8 w-full  border-b-2 font-semibold`}>
                Rule Config.
              </header>
              <div className="grid grid-cols-6 gap-x-4">
                <MultiFormWrapper
                  formObject={CopyRuleConfig}
                  onChange={handleOnCopyChange}
                  stateData={copyPromocodeStateData}
                  errors={errors}
                  register={register}
                  getValues={getValues}
                />
              </div>
              <div className="flex justify-end">
                <div className="mt-6 ">
                  <Button
                    type="submit"
                    btnName={'Create'}
                    btnType={'primary'}
                    className="!rounded-md !px-6"
                  />
                </div>
              </div>
            </form>
          </div>
        </DirectorDetailsModal>
      )}

      {detailsModal && (
        <PromocodeDetails
          couponDetails={couponDetails}
          setDetailsModal={setDetailsModal}
        />
      )}

      {deleteModal && (
        <CancelPaymentModal
          loader={promoLoader}
          onClick={deleteHandler}
          setModal={setDeleteModal}
        />
      )}
    </>
  );
};

export default Promocode;
