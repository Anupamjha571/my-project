import { useRouter } from 'next/router';
import React from 'react';
import { useCookies } from 'react-cookie';
import { useForm } from 'react-hook-form';

import { useCibil } from '@/context/CibilContext';
import { CookieNames, CreditScoreFields } from '@/utils/constants';

import FormWrapper from '../formWrapper';
import CreditScoreBanner from './CreditScoreBanner';

function CreditScoreForm() {
  const [cookies, setCookie] = useCookies(CookieNames);
  const { setCibilData, setCibilDataLoading, cibilDataLoading } = useCibil();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
    setFocus,
    setError,
    clearErrors,
  } = useForm();
  const router = useRouter();
  const filedValues = watch();
  const submitHandler = async (data) => {
    setCibilDataLoading(true);
    try {
      // const apiUrl = attachParams(GET_CIBIL, {
      //   fullName: data.fullName,
      //   dob: moment(data.dob, 'YYYY-MM-DD').valueOf(),
      //   pan: data.pan,
      //   // userId: cookies?.userId,
      //   userId: 'USR-66698',
      // });
      // const res = await FetchApi(apiUrl.href, 'GET', {
      //   Authorization: `Bearer ${cookies?.token}`,
      // });
      // if (res?.payload) {
      //   setCibilData(res?.payload);
      //   router.push('/credit-score');
      // }
      const dummyData = {
        payload: {
          userId: 'USR-66698',
          name: 'YOGESH KUMAR',
          dob: '04-01-1984',
          panNumber: 'FDTPS5366E',
          mobile: '8859780050',
          email: 'bhadanayogesh18@gmail.com',
          success: true,
          message: 'SUCCESS',
          status: 'COMPLETED',
          overdueAmount: 9120,
          totalInstallments: 151,
          bouncedDpds: 15,
          totalOverDueAmount: null,
          voterIds: [
            {
              index: '1',
              value: 'CZY2336956',
            },
          ],
          dobs: [
            {
              index: '1',
              value: '04-01-1984',
            },
          ],
          emails: null,
          pans: [
            {
              index: '1',
              value: 'FDTPS5366E',
            },
          ],
          rationCards: null,
          passports: null,
          drivingLicenses: null,
          phones: [
            {
              index: '1',
              value: '88597800508859780050',
            },
            {
              index: '2',
              value: '8859780050',
            },
          ],
          addresses: [
            {
              index: '1',
              value:
                'ALINAGAR PO CHAKANWALA .                    .. 999999 99 ',
            },
            {
              index: '2',
              value: 'C/O FATEH SINGH,  ALINAGAR PO CHAKANWALA 244225 UP ',
            },
            {
              index: '3',
              value: 'ALINAGAR PO CHAKANWALA / // 244225 UP ',
            },
            {
              index: '4',
              value:
                'ALINAGAR PO CHAKANWALA .                    .. 244225 UP ',
            },
            {
              index: '5',
              value: 'ALINAGAR PO CHAKANWALA ..                    .. . 0 ',
            },
            {
              index: '6',
              value:
                'VILL ALINAGAR POST CHAKAN BALA DIST AMROHA JYOTIBA PHULE NAGAR UTTAR PRADESH 244225 UP ',
            },
            {
              index: '7',
              value:
                'VILL ALINAGARPOST CHAKAN BALADIST A MROHA ., IN, 244225 JYOTIBA PHULE NAGAR UTTAR PRADESH 244235 UP ',
            },
            {
              index: '8',
              value:
                'ALINAGAR PO CHAKANWALA ..                    .. . 244225 UP ',
            },
            {
              index: '9',
              value:
                'C/O FATEH SINGH,  ALINAGAR PO CHAKANWALA ALIC1 244225 UP ',
            },
            {
              index: '10',
              value: 'VILL ALINAGAR POST CHAKAN BALA DIST AMROHA 244225 UP ',
            },
          ],
          names: [
            {
              index: '1',
              value: 'YOGESH KUMAR',
            },
          ],
          others: null,
          employment: [],
          accountTradeLines: [
            {
              accountNumber: '8512NG48298028',
              creditGrantor: 'PRATHAMA UP GRAMIN BANK',
              creditGrantorGroup: 'Category D',
              creditGrantorType: 'RRB',
              acctType: 'AUTO LOAN (PERSONAL)',
              reportedDt: '31-12-0004',
              accountStatus: 'Active',
              closedDt: '',
              disbursedAmt: 727000.0,
              paymentStartDt: '27-11-2024',
              disbursedDt: '28-11-0002',
              emiAmount: 11550.0,
              creditLimit: 0.0,
              cashLimit: 0.0,
              currentBal: 692373.0,
              repaymentTenure: '84',
              interestRate: '0.0',
              actualPayment: 0.0,
              lastPaymentDt: '17-12-0004',
              overdueAmt: '0',
              lastPaidAmount: 0.0,
              paymentHistory: [
                {
                  month: 'May:2025',
                  value: '000/STD',
                },
                {
                  month: 'Apr:2025',
                  value: '000/STD',
                },
                {
                  month: 'Mar:2025',
                  value: '000/STD',
                },
                {
                  month: 'Feb:2025',
                  value: '000/STD',
                },
                {
                  month: 'Jan:2025',
                  value: '000/STD',
                },
                {
                  month: 'Dec:2024',
                  value: '000/STD',
                },
                {
                  month: 'Nov:2024',
                  value: '000/STD',
                },
                {
                  month: 'Oct:2024',
                  value: '000/STD',
                },
              ],
              dpd: 0,
              threeMonthDpd: 0,
              sixMonthDpd: 0,
              twelveMonthDpd: 0,
              sma: 0,
              lss: 0,
              dbt: 0,
            },
            {
              accountNumber: '85629900000064',
              creditGrantor: 'PRATHAMA UP GRAMIN BANK',
              creditGrantorGroup: 'Category D',
              creditGrantorType: 'RRB',
              acctType: 'HOUSING LOAN',
              reportedDt: '31-12-0004',
              accountStatus: 'Active',
              closedDt: '',
              disbursedAmt: 2500000.0,
              paymentStartDt: '28-05-2025',
              disbursedDt: '05-12-0007',
              emiAmount: 0.0,
              creditLimit: 0.0,
              cashLimit: 0.0,
              currentBal: 2488935.0,
              repaymentTenure: '36',
              interestRate: '0.0',
              actualPayment: 0.0,
              lastPaymentDt: '28-12-0004',
              overdueAmt: '0',
              lastPaidAmount: 0.0,
              paymentHistory: null,
              dpd: 0,
              threeMonthDpd: 0,
              sixMonthDpd: 0,
              twelveMonthDpd: 0,
              sma: 0,
              lss: 0,
              dbt: 0,
            },
            {
              accountNumber: '8562NC48277217',
              creditGrantor: 'PRATHAMA UP GRAMIN BANK',
              creditGrantorGroup: 'Category D',
              creditGrantorType: 'RRB',
              acctType: 'HOUSING LOAN',
              reportedDt: '31-12-0004',
              accountStatus: 'Active',
              closedDt: '',
              disbursedAmt: 200000.0,
              paymentStartDt: '26-08-2022',
              disbursedDt: '27-12-0006',
              emiAmount: 1854.0,
              creditLimit: 0.0,
              cashLimit: 0.0,
              currentBal: 184055.0,
              repaymentTenure: '180',
              interestRate: '0.0',
              actualPayment: 0.0,
              lastPaymentDt: '26-12-0004',
              overdueAmt: '0',
              lastPaidAmount: 0.0,
              paymentHistory: [
                {
                  month: 'May:2025',
                  value: '000/STD',
                },
                {
                  month: 'Apr:2025',
                  value: '033/STD',
                },
                {
                  month: 'Mar:2025',
                  value: '003/STD',
                },
                {
                  month: 'Feb:2025',
                  value: '000/STD',
                },
                {
                  month: 'Jan:2025',
                  value: '000/STD',
                },
                {
                  month: 'Dec:2024',
                  value: '000/STD',
                },
                {
                  month: 'Nov:2024',
                  value: '000/STD',
                },
                {
                  month: 'Oct:2024',
                  value: '000/STD',
                },
                {
                  month: 'Sep:2024',
                  value: '000/STD',
                },
                {
                  month: 'Aug:2024',
                  value: '000/STD',
                },
                {
                  month: 'Jul:2024',
                  value: '000/STD',
                },
                {
                  month: 'Jun:2024',
                  value: '000/STD',
                },
                {
                  month: 'May:2024',
                  value: '000/STD',
                },
                {
                  month: 'Apr:2024',
                  value: '000/STD',
                },
                {
                  month: 'Mar:2024',
                  value: '000/STD',
                },
                {
                  month: 'Feb:2024',
                  value: '000/STD',
                },
                {
                  month: 'Jan:2024',
                  value: '000/STD',
                },
                {
                  month: 'Dec:2023',
                  value: '000/STD',
                },
                {
                  month: 'Nov:2023',
                  value: '000/STD',
                },
                {
                  month: 'Oct:2023',
                  value: '000/STD',
                },
                {
                  month: 'Sep:2023',
                  value: '000/STD',
                },
                {
                  month: 'Aug:2023',
                  value: '000/STD',
                },
                {
                  month: 'Jul:2023',
                  value: '000/STD',
                },
                {
                  month: 'Jun:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'May:2023',
                  value: 'XXX/XXX',
                },
                {
                  month: 'Apr:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'Mar:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'Feb:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'Jan:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'Dec:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Nov:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Oct:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Sep:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Aug:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Jul:2022',
                  value: 'XXX/STD',
                },
              ],
              dpd: 2,
              threeMonthDpd: 2,
              sixMonthDpd: 0,
              twelveMonthDpd: 0,
              sma: 0,
              lss: 0,
              dbt: 0,
            },
            {
              accountNumber: '85629349180781',
              creditGrantor: 'PRATHAMA UP GRAMIN BANK',
              creditGrantorGroup: 'Category D',
              creditGrantorType: 'RRB',
              acctType: 'OVERDRAFT',
              reportedDt: '30-12-0005',
              accountStatus: 'Closed',
              closedDt: '10-11-0002',
              disbursedAmt: 165000.0,
              paymentStartDt: '05-08-2022',
              disbursedDt: '08-12-0005',
              emiAmount: 0.0,
              creditLimit: 0.0,
              cashLimit: 0.0,
              currentBal: 0.0,
              repaymentTenure: '0',
              interestRate: '0.0',
              actualPayment: 0.0,
              lastPaymentDt: '05-12-0007',
              overdueAmt: null,
              lastPaidAmount: 0.0,
              paymentHistory: null,
              dpd: 0,
              threeMonthDpd: 0,
              sixMonthDpd: 0,
              twelveMonthDpd: 0,
              sma: 0,
              lss: 0,
              dbt: 0,
            },
            {
              accountNumber: 'XXXXXXXXXX8176',
              creditGrantor: 'PRATHAMA UP GRAMIN BANK',
              creditGrantorGroup: 'Category D',
              creditGrantorType: 'RRB',
              acctType: 'KISAN CREDIT CARD',
              reportedDt: '31-12-0004',
              accountStatus: 'Active',
              closedDt: '',
              disbursedAmt: 438000.0,
              paymentStartDt: '03-10-2024',
              disbursedDt: '30-12-0008',
              emiAmount: 0.0,
              creditLimit: 0.0,
              cashLimit: 0.0,
              currentBal: 408120.0,
              repaymentTenure: '36',
              interestRate: '0.0',
              actualPayment: 0.0,
              lastPaymentDt: '03-11-0002',
              overdueAmt: '9,120',
              lastPaidAmount: 0.0,
              paymentHistory: null,
              dpd: 0,
              threeMonthDpd: 0,
              sixMonthDpd: 0,
              twelveMonthDpd: 0,
              sma: 0,
              lss: 0,
              dbt: 0,
            },
            {
              accountNumber: '8520AH36477673',
              creditGrantor: 'PRATHAMA UP GRAMIN BANK',
              creditGrantorGroup: 'Category D',
              creditGrantorType: 'RRB',
              acctType: 'BUSINESS LOAN PRIORITY SECTOR  AGRICULTURE',
              reportedDt: '30-12-0005',
              accountStatus: 'Closed',
              closedDt: '08-12-0005',
              disbursedAmt: 200000.0,
              paymentStartDt: '28-08-2019',
              disbursedDt: '16-12-0004',
              emiAmount: 0.0,
              creditLimit: 0.0,
              cashLimit: 0.0,
              currentBal: 0.0,
              repaymentTenure: '84',
              interestRate: '0.0',
              actualPayment: 0.0,
              lastPaymentDt: '28-12-0007',
              overdueAmt: null,
              lastPaidAmount: 0.0,
              paymentHistory: null,
              dpd: 0,
              threeMonthDpd: 0,
              sixMonthDpd: 0,
              twelveMonthDpd: 0,
              sma: 0,
              lss: 0,
              dbt: 0,
            },
            {
              accountNumber: '565151000645075',
              creditGrantor: 'UNION BANK OF INDIA',
              creditGrantorGroup: 'Category C',
              creditGrantorType: 'NAB',
              acctType: 'OVERDRAFT',
              reportedDt: '26-12-0006',
              accountStatus: 'Closed',
              closedDt: '26-12-0006',
              disbursedAmt: 100000.0,
              paymentStartDt: '30-12-2015',
              disbursedDt: '30-11-0001',
              emiAmount: 0.0,
              creditLimit: 0.0,
              cashLimit: 0.0,
              currentBal: 0.0,
              repaymentTenure: '0',
              interestRate: '8.7',
              actualPayment: 0.0,
              lastPaymentDt: '',
              overdueAmt: '0',
              lastPaidAmount: 0.0,
              paymentHistory: [
                {
                  month: 'Jul:2022',
                  value: '001/STD',
                },
                {
                  month: 'Jun:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'May:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Apr:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Mar:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Feb:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Jan:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Dec:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Nov:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Oct:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Sep:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Aug:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Jul:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Jun:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'May:2021',
                  value: 'XXX/SUB',
                },
                {
                  month: 'Apr:2021',
                  value: 'XXX/SUB',
                },
                {
                  month: 'Mar:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Feb:2021',
                  value: 'XXX/XXX',
                },
                {
                  month: 'Jan:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Dec:2020',
                  value: 'XXX/XXX',
                },
                {
                  month: 'Nov:2020',
                  value: 'XXX/XXX',
                },
                {
                  month: 'Oct:2020',
                  value: '058/STD',
                },
                {
                  month: 'Sep:2020',
                  value: '027/STD',
                },
                {
                  month: 'Aug:2020',
                  value: '000/STD',
                },
                {
                  month: 'Jul:2020',
                  value: '000/STD',
                },
                {
                  month: 'Jun:2020',
                  value: '000/STD',
                },
                {
                  month: 'May:2020',
                  value: '000/STD',
                },
                {
                  month: 'Apr:2020',
                  value: '000/STD',
                },
                {
                  month: 'Mar:2020',
                  value: '000/STD',
                },
                {
                  month: 'Feb:2020',
                  value: '152/SUB',
                },
                {
                  month: 'Jan:2020',
                  value: '123/SUB',
                },
                {
                  month: 'Dec:2019',
                  value: '092/STD',
                },
                {
                  month: 'Nov:2019',
                  value: '061/STD',
                },
                {
                  month: 'Oct:2019',
                  value: '031/STD',
                },
                {
                  month: 'Sep:2019',
                  value: '000/STD',
                },
                {
                  month: 'Aug:2019',
                  value: '062/STD',
                },
              ],
              dpd: 9,
              threeMonthDpd: 9,
              sixMonthDpd: 8,
              twelveMonthDpd: 0,
              sma: 0,
              lss: 0,
              dbt: 0,
            },
            {
              accountNumber: '560631000743551',
              creditGrantor: 'UNION BANK OF INDIA',
              creditGrantorGroup: 'Category C',
              creditGrantorType: 'NAB',
              acctType: 'HOUSING LOAN',
              reportedDt: '27-12-0006',
              accountStatus: 'Closed',
              closedDt: '27-12-0006',
              disbursedAmt: 1000000.0,
              paymentStartDt: '15-10-2015',
              disbursedDt: '15-12-0008',
              emiAmount: 9623.0,
              creditLimit: 0.0,
              cashLimit: 0.0,
              currentBal: 0.0,
              repaymentTenure: '188',
              interestRate: '8.4',
              actualPayment: 0.0,
              lastPaymentDt: '',
              overdueAmt: '0',
              lastPaidAmount: 0.0,
              paymentHistory: [
                {
                  month: 'Jul:2022',
                  value: '000/STD',
                },
                {
                  month: 'Jun:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'May:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Apr:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Mar:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Feb:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Jan:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Dec:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Nov:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Oct:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Sep:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Aug:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Jul:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Jun:2021',
                  value: 'XXX/XXX',
                },
                {
                  month: 'May:2021',
                  value: 'XXX/XXX',
                },
                {
                  month: 'Apr:2021',
                  value: 'XXX/SUB',
                },
                {
                  month: 'Mar:2021',
                  value: 'XXX/XXX',
                },
                {
                  month: 'Feb:2021',
                  value: 'XXX/XXX',
                },
                {
                  month: 'Jan:2021',
                  value: 'XXX/XXX',
                },
                {
                  month: 'Dec:2020',
                  value: 'XXX/XXX',
                },
                {
                  month: 'Nov:2020',
                  value: 'XXX/XXX',
                },
                {
                  month: 'Oct:2020',
                  value: '016/STD',
                },
                {
                  month: 'Sep:2020',
                  value: '000/STD',
                },
                {
                  month: 'Aug:2020',
                  value: '000/STD',
                },
                {
                  month: 'Jul:2020',
                  value: '000/STD',
                },
                {
                  month: 'Jun:2020',
                  value: '000/STD',
                },
                {
                  month: 'May:2020',
                  value: '000/STD',
                },
                {
                  month: 'Apr:2020',
                  value: '000/STD',
                },
                {
                  month: 'Mar:2020',
                  value: '000/STD',
                },
                {
                  month: 'Feb:2020',
                  value: '000/SUB',
                },
                {
                  month: 'Jan:2020',
                  value: '016/SUB',
                },
                {
                  month: 'Dec:2019',
                  value: '000/STD',
                },
                {
                  month: 'Nov:2019',
                  value: '000/STD',
                },
                {
                  month: 'Oct:2019',
                  value: '006/STD',
                },
                {
                  month: 'Sep:2019',
                  value: '005/STD',
                },
                {
                  month: 'Aug:2019',
                  value: '000/STD',
                },
              ],
              dpd: 4,
              threeMonthDpd: 4,
              sixMonthDpd: 4,
              twelveMonthDpd: 0,
              sma: 0,
              lss: 0,
              dbt: 0,
            },
            {
              accountNumber: '1182NCGCC01150019',
              creditGrantor: 'UNION BANK OF INDIA',
              creditGrantorGroup: 'Category C',
              creditGrantorType: 'NAB',
              acctType: 'OTHER',
              reportedDt: '30-12-0008',
              accountStatus: 'Closed',
              closedDt: '15-12-0008',
              disbursedAmt: 100000.0,
              paymentStartDt: '15-09-2015',
              disbursedDt: '07-12-0008',
              emiAmount: 0.0,
              creditLimit: 0.0,
              cashLimit: 0.0,
              currentBal: 0.0,
              repaymentTenure: '0',
              interestRate: '0.0',
              actualPayment: 0.0,
              lastPaymentDt: '15-12-0008',
              overdueAmt: '0',
              lastPaidAmount: 0.0,
              paymentHistory: null,
              dpd: 0,
              threeMonthDpd: 0,
              sixMonthDpd: 0,
              twelveMonthDpd: 0,
              sma: 0,
              lss: 0,
              dbt: 0,
            },
            {
              accountNumber: '560631000743543',
              creditGrantor: 'UNION BANK OF INDIA',
              creditGrantorGroup: 'Category C',
              creditGrantorType: 'NAB',
              acctType: 'HOUSING LOAN',
              reportedDt: '31-12-0007',
              accountStatus: 'Closed',
              closedDt: '17-12-0007',
              disbursedAmt: 800000.0,
              paymentStartDt: '24-09-2015',
              disbursedDt: '25-12-0007',
              emiAmount: 0.0,
              creditLimit: 0.0,
              cashLimit: 0.0,
              currentBal: 0.0,
              repaymentTenure: '0',
              interestRate: '10.45',
              actualPayment: 0.0,
              lastPaymentDt: '',
              overdueAmt: '0',
              lastPaidAmount: 0.0,
              paymentHistory: [
                {
                  month: 'Aug:2024',
                  value: '000/STD',
                },
                {
                  month: 'Jul:2024',
                  value: '000/XXX',
                },
                {
                  month: 'Jun:2024',
                  value: '000/XXX',
                },
                {
                  month: 'May:2024',
                  value: '000/XXX',
                },
                {
                  month: 'Apr:2024',
                  value: '000/XXX',
                },
                {
                  month: 'Mar:2024',
                  value: '000/XXX',
                },
                {
                  month: 'Feb:2024',
                  value: 'XXX/STD',
                },
                {
                  month: 'Jan:2024',
                  value: 'XXX/STD',
                },
                {
                  month: 'Dec:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'Nov:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'Oct:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'Sep:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'Aug:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'Jul:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'Jun:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'May:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'Apr:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'Mar:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'Feb:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'Jan:2023',
                  value: 'XXX/STD',
                },
                {
                  month: 'Dec:2022',
                  value: 'XXX/XXX',
                },
                {
                  month: 'Nov:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Oct:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Sep:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Aug:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Jul:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Jun:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'May:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Apr:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Mar:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Feb:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Jan:2022',
                  value: 'XXX/STD',
                },
                {
                  month: 'Dec:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Nov:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Oct:2021',
                  value: 'XXX/STD',
                },
                {
                  month: 'Sep:2021',
                  value: 'XXX/STD',
                },
              ],
              dpd: 0,
              threeMonthDpd: 0,
              sixMonthDpd: 0,
              twelveMonthDpd: 0,
              sma: 0,
              lss: 0,
              dbt: 0,
            },
            {
              accountNumber: 'XXXXXXXXXX5840',
              creditGrantor: 'PRATHAMA UP GRAMIN BANK',
              creditGrantorGroup: 'Category D',
              creditGrantorType: 'RRB',
              acctType: 'KISAN CREDIT CARD',
              reportedDt: '30-12-0005',
              accountStatus: 'Closed',
              closedDt: '23-12-0002',
              disbursedAmt: 219000.0,
              paymentStartDt: '19-12-2019',
              disbursedDt: '26-12-0004',
              emiAmount: 0.0,
              creditLimit: 0.0,
              cashLimit: 0.0,
              currentBal: 0.0,
              repaymentTenure: '0',
              interestRate: '0.0',
              actualPayment: 0.0,
              lastPaymentDt: '19-11-0001',
              overdueAmt: null,
              lastPaidAmount: 0.0,
              paymentHistory: null,
              dpd: 0,
              threeMonthDpd: 0,
              sixMonthDpd: 0,
              twelveMonthDpd: 0,
              sma: 0,
              lss: 0,
              dbt: 0,
            },
          ],
          inquiryHistory: [
            {
              index: '1',
              lenderName: 'PRATHAMA UP GRAMIN BANK',
              lenderType: '',
              inquiryDt: '10-12-0005',
              ownershipType: 'PRIMARY',
              creditInqPurpsType: 'Other',
              creditInquiryStage: null,
              amount: null,
              remark: null,
              loanType: null,
            },
            {
              index: '2',
              lenderName: 'PRATHAMA UP GRAMIN BANK',
              lenderType: '',
              inquiryDt: '28-12-0002',
              ownershipType: 'PRIMARY',
              creditInqPurpsType: 'Auto Loan',
              creditInquiryStage: null,
              amount: null,
              remark: null,
              loanType: null,
            },
            {
              index: '3',
              lenderName: 'PRATHAMA UP GRAMIN BANK',
              lenderType: '',
              inquiryDt: '28-11-0002',
              ownershipType: 'PRIMARY',
              creditInqPurpsType: 'Auto Loan',
              creditInquiryStage: null,
              amount: null,
              remark: null,
              loanType: null,
            },
          ],
          scores: [
            {
              name: 'PERFORM CONSUMER 2.2',
              version: null,
              value: '565',
              description: null,
            },
          ],
          accountSummaries: {
            noOfAccounts: '11',
            activeAccounts: '4',
            overdueAccounts: '1',
            securedAccounts: '5',
            unsecuredAccounts: '6',
            untaggedAccounts: '0',
            totalCurrentBalance: '3773483.0',
            currentBalanceSecured: '3365363.0',
            currentBalanceUnsecured: '408120.0',
            totalSanctionedAmount: '3865000.0',
            totalDisbursedAmount: '3865000.0',
          },
        },
        sum: 0.0,
        timestamp: 1751459369690,
        error: null,
      };
      setCibilData(dummyData?.payload);
      router.push('/credit-score');
    } catch (error) {
      setCibilDataLoading(false);
    } finally {
      setCibilDataLoading(false);
    }
  };
  if (cibilDataLoading)
    return (
      <div className="flex h-screen w-full items-center justify-center">
        Fetching your credit score...
      </div>
    );
  return (
    <div className="flex flex-col gap-7">
      <CreditScoreBanner />

      <div className="p-4">
        <div className="mb-4 text-base font-semibold leading-normal text-blue-950">
          Please provide your basic details to fetch the credit score
        </div>
        <FormWrapper
          form={CreditScoreFields}
          errors={errors}
          watch={watch}
          register={register}
          setValue={setValue}
          setFocus={setFocus}
          setError={setError}
          clearErrors={clearErrors}
          reset={reset}
          handleSubmit={handleSubmit}
          submitHandler={submitHandler}
          btnType={'primary'}
          btnText={'Proceed'}
          formBtn={true}
          disableBtn={!filedValues?.gstCheckbox}
        />
      </div>
    </div>
  );
}

export default CreditScoreForm;
