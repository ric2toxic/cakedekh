/* eslint-disable array-callback-return */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import queryString from 'query-string';
import * as Yup from 'yup';
import {
  Formik, Form,
} from 'formik';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';
import './LoginScreen.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircle, faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import RegisterImage from '../../images/loginicon/Register_Image.png';
import Indiaflagexp from '../../images/loginicon/India-flag.jpg';
import CA_Blue from '../../images/paln_CA_img_blue.png';
import SME_Blue from '../../images/user_end_sme_blue.png';
import CA_White from '../../images/paln_CA_img_white.png';
import SME_White from '../../images/user_end_sme_white.png';
import NumericInput from '../../components/NumericInput';
import ShowAlert from '../../components/ShowAlert';
import { sendOTPForSignUp, signUpUser } from '../../api/authenticationAPI';
import ErrorFocus from '../../components/ErrorFocus';
import Verify from './Verify';
import { BASE_PATH } from '../../app/constants';
import TermsAndConditionsPopup from './TermsAndConditionsPopup';
import { GoogleAnalytics } from '../../utils/UtilityFunctions';

const atLeasetDigit = new RegExp(/(?=.*\d)[\S]{1,}$/);
const atLeasetUpperCase = new RegExp(/(?=.*[A-Z])[\S]{1,}$/);
const atLeasetLowerCase = new RegExp(/(?=.*[a-z])[\S]{1,}$/);
// const atLeasetSpecial = new RegExp(/(?=.*[@$!%*?&])[\S]{1,}$/);
const atLeasetEight = new RegExp(/[\S]{8,}$/);

export const signUpFormValidationSchema = Yup.object().shape({
  mobile_no: Yup.number()
    .required('Mobile Number is required')
    .min(5999999999, 'Invalid Mobile Number')
    .max(9999999999, 'Invalid Mobile Number'),
  email: Yup.string().trim().required('Email is required').email('Invalid Email'),
  full_name: Yup.string()
    .required('Name is required')
    .max(75, 'Maximum 75 characters allowed')
    .matches(/[A-Za-z0-9 .&_/-]+$/, 'Invalid Name'),
  organization_name: Yup.string()
    .required('Organization / Firm Name is required')
    .max(75, 'Maximum 75 characters allowed')
    .matches(/[A-Za-z0-9 .&_/-]+$/, 'Invalid Organization / Firm Name'),
  password: Yup.string().trim()
    .required('Password is required')
    .matches(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[\S]{8,}$/, 'Invalid Password'),
  password_confirmation: Yup.string()
    .required('Confirm password is required')
    .oneOf([Yup.ref('password'), null], 'Passwords must match'),
  organization_type: Yup.string()
    .required('Organization / Firm Type is required'),
});

const SignUpScreen = ({ history }) => {
  const location = useLocation();
  const searchStr = location.search;
  const params = queryString.parse(location.search);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [isOTPSent, setIsOTPSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordTooltip, setShowPasswordTooltip] = useState(false);
  const [signUpData, setSignUpData] = useState({
    otp_verification_id: '',
    country_code: '+91',
    mobile_no: '',
    email: '',
    full_name: '',
    organization_name: '',
    password: '',
    password_confirmation: '',
    utm_source: 'expressTDS.com',
    organization_type: '',
    terms_and_conditions: true,
  });

  const [showTandC, setShowTandC] = useState(false);

  const sendSignUpOTP = async (values) => {
    setLoading(true);
    setSignUpData({ ...signUpData, ...values });
    const data = {
      country_code: values.country_code,
      mobile_no: values.mobile_no,
      email: values.email,
      organization_type: values.organization_type,
      organization_name: values.organization_name
    };

    try {
      const result = await sendOTPForSignUp(data);
      setIsOTPSent(true);
      setSignUpData({ ...values, otp_verification_id: result.data.otp_verification_id });
    } catch (err) {
      setError(err.message);
      console.error('Error in send otp: ', err);
    }
    setLoading(false);
  };

  const signUp = async (data) => {
    setLoading(true);

    try {
      const result = await signUpUser(data);
      setSuccess(result.message);
      localStorage.setItem('kdksoft-token', result.data.token);
      localStorage.setItem('signup', true);
      history.push(`${BASE_PATH}`);
    } catch (err) {
      setError(err.message);
      console.error('Error in send otp: ', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    const newParams = {};
    Object.keys(params).map((paramKey) => {
      if (Array.isArray(params[paramKey])) {
        newParams[paramKey] = params[paramKey][0];
      } else {
        newParams[paramKey] = params[paramKey];
      }
    });
    setSignUpData({ ...signUpData, ...newParams });
  }, [searchStr]);

  useEffect(() => {
    GoogleAnalytics();
  }, []);

  return (
    <div>
      <ShowAlert
        error={error}
        success={success}
        onClose={() => { setError(null); setSuccess(null); }}
      />
      <TermsAndConditionsPopup show={showTandC} handleClose={() => setShowTandC(false)} />
      {isOTPSent ? (
        <Verify
          mobile_no={signUpData.mobile_no}
          otp_verification_id={signUpData.otp_verification_id}
          handleProceed={(otpVerificationId) => {
            setSignUpData({ ...signUpData, otp_verification_id: otpVerificationId });
            signUp({ ...signUpData, otp_verification_id: otpVerificationId });
          }}
          resendOTP={() => sendSignUpOTP(signUpData)}
        />
      ) : (
          <div className="container clear-padd ma-0 position-center ng-scope bgclretds mt-2">

            <div className="col-xs-2 col-sm-2 col-sm-2 login-empty-container" />
            <div className="col-xs-12 col-lg-12 col-md-12 col-sm-12 login-container mt-28 vertical-center">

              <div className="row">
                <div className=" col-md-6 mt-2">
                  <p className="">
                    <span className="fileetdssm" style={{ color: ' #31719b' }}>
                      Sign Up for Free Trial
                  </span>

                  </p>
                </div>
                <div className=" col-md-6 mt-2 pr-0">
                  <span className="btn btn-default float-right backhbtnls">
                    <a href="https://www.expressgst.com/">  Back to Home</a>
                  </span>
                </div>

              </div>

              <div className="row">
                <div className="col-xs-12 col-sm-12  col-xs-4 col-sm-4 col-md-4 login-img-caontainer">
                  <img className="" src={RegisterImage} alt="mobile" ng-click="close()" />
                </div>

                <div className=" login-form-container col-xs-12 col-sm-12 col-xs-8 col-sm-8 col-md-8 bg-whitecolor formBorder">
                  <Formik
                    initialValues={signUpData}
                    validateOnChange={false}
                    validateOnBlur={false}
                    validationSchema={signUpFormValidationSchema}
                    onSubmit={(values) => {
                      // same shape as initial values
                      console.log('Submit values: ', values);
                      sendSignUpOTP(values);
                    }}
                    enableReinitialize
                  >
                    {({
                      errors, values, setFieldValue,
                    }) => {
                      if (Object.keys(errors).length > 0) {
                        console.log('Form Errors: ', errors);
                      }

                      return (
                        <Form key={1} autoComplete="off" className="form-horizontal logforms">
                          <ErrorFocus />

                          <div className="row ">
                            <div className="col-xs-6 col-sm-6 col-md-6">
                              <div className="form-group form-group2">
                                <div className="col-xs-12 col-sm-12 col-md-12 signup-form-input-box">
                                  <input
                                    type="text"
                                    className="form-control lg-input inputplace inputplace1"
                                    name="Name"
                                    placeholder="Enter Full Name"
                                    required=""
                                    value={values.full_name}
                                    maxLength={75}
                                    onChange={(e) => setFieldValue('full_name', e.target.value)}
                                    disabled={signUpData.ckey}
                                  />
                                  {errors.full_name ? <span className="signup_error_msg">{errors.full_name}</span> : null}
                                </div>
                              </div>
                            </div>
                            <div className="col-xs-6 col-sm-6 col-md-6">
                              <div className="form-group form-group2">
                                <div className="col-xs-12 col-sm-12 col-md-12 signup-form-input-box">
                                  <input
                                    type="text"
                                    className="form-control lg-input inputplace inputplace1"
                                    name="organization_name"
                                    placeholder="Enter Organization / Firm Name"
                                    required=""
                                    value={values.organization_name}
                                    maxLength={75}
                                    onChange={(e) => setFieldValue('organization_name', e.target.value)}
                                    disabled={signUpData.ckey}
                                  />
                                  {errors.organization_name ? <span className="signup_error_msg">{errors.organization_name}</span> : null}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="row ">
                            <div className="col-xs-6 col-sm-6 col-md-6">
                              <div className="form-group form-group2">
                                <div className="col-xs-12 col-sm-12 col-md-12 signup-form-input-box">
                                  <div className="input-group mb-3">
                                    <div className="input-group-prepend inpgpbx">
                                      <img className="flag_icon" src={Indiaflagexp} alt="mobile" />
                                    </div>
                                    <NumericInput
                                      type="tel"
                                      className="form-control lg-input inputplace inputplace1"
                                      name="mobile"
                                      placeholder="Enter Mobile Number"
                                      maxLength={10}
                                      value={values.mobile_no}
                                      onChange={(e) => setFieldValue('mobile_no', e.target.value)}
                                      disabled={signUpData.ckey}
                                    />
                                  </div>
                                  {errors.mobile_no ? <span className="col-sm-10 signup_error_msg">{errors.mobile_no}</span> : null}
                                </div>
                              </div>
                            </div>

                            <div className="col-xs-6 col-sm-6 col-md-6">
                              <div className="form-group form-group2">
                                <div className="col-xs-12 col-sm-12 col-md-12 signup-form-input-box">
                                  <input
                                    type="email"
                                    className="form-control lg-input inputplace inputplace1"
                                    name="email"
                                    placeholder="Enter Email ID"
                                    required=""
                                    value={values.email}
                                    onChange={(e) => setFieldValue('email', e.target.value)}
                                    disabled={signUpData.ckey}
                                  />
                                  {errors.email ? <span className="signup_error_msg">{errors.email}</span> : null}
                                </div>

                              </div>
                            </div>
                          </div>

                          <div className="row ">
                            <div className="col-xs-6 col-sm-6 col-md-6">
                              <div className="form-group form-group2">
                                <div className="col-xs-12 col-sm-12 col-md-12 signup-form-input-box">
                                  {showPassword ? (
                                    <div className="input-group mb-3 tooltipshowoh">
                                      <input
                                        type="input"
                                        className="form-control lg-input inputplace inputplace1"
                                        name="password"
                                        placeholder="Enter Password"
                                        required=""
                                        onFocus={() => setShowPasswordTooltip(true)}
                                        onBlur={() => setShowPasswordTooltip(false)}
                                        value={values.password}
                                        onChange={(e) => setFieldValue('password', e.target.value)}
                                      />
                                      <div className="input-group-prepend eyeipbox" onClick={() => setShowPassword(false)} style={{ cursor: 'pointer' }}>
                                        <FontAwesomeIcon icon={faEyeSlash} />
                                      </div>
                                    </div>
                                  ) : (
                                      <div className="input-group mb-3 tooltipshowoh">
                                        <input
                                          type="password"
                                          className="form-control lg-input inputplace inputplace1"
                                          name="password"
                                          placeholder="Enter Password"
                                          required=""
                                          onFocus={() => setShowPasswordTooltip(true)}
                                          onBlur={() => setShowPasswordTooltip(false)}
                                          value={values.password}
                                          onChange={(e) => setFieldValue('password', e.target.value)}
                                          autoComplete="new-password"
                                        />
                                        <div className="input-group-prepend eyeipbox" onClick={() => setShowPassword(true)} style={{ cursor: 'pointer' }}>
                                          <FontAwesomeIcon icon={faEye} />
                                        </div>
                                      </div>
                                    )}

                                  {showPasswordTooltip && (
                                    <div className="toolbox">
                                      <div className="passlist">
                                        <p className="passmust">Password Must</p>
                                        <span>
                                          <span className="passlisticon">
                                            <FontAwesomeIcon
                                              icon={faCircle}
                                              color={atLeasetDigit.test(values.password) ? 'green' : ''}
                                            />
                                          </span>
                                  Have One Number
                                </span>
                                        <br />
                                        <span>
                                          <span className="passlisticon">
                                            <FontAwesomeIcon
                                              icon={faCircle}
                                              color={atLeasetUpperCase.test(values.password) ? 'green' : ''}
                                            />
                                          </span>
                                  Have One Uppercase Character
                                </span>
                                        <br />
                                        <span>
                                          <span className="passlisticon">
                                            <FontAwesomeIcon
                                              icon={faCircle}
                                              color={atLeasetLowerCase.test(values.password) ? 'green' : ''}
                                            />
                                          </span>
                                  Have One Lowercase Character
                                </span>
                                        { /* <br />
                                <span>
                                  <span className="passlisticon">
                                    <FontAwesomeIcon
                                      icon={faCircle}
                                      color={atLeasetSpecial.test(values.password) ? 'green' : ''}
                                    />
                                  </span>
                                  Have One Special Character
                                </span> */ }
                                        <span>
                                          <br />
                                          <span className="passlisticon">
                                            <FontAwesomeIcon
                                              icon={faCircle}
                                              color={atLeasetEight.test(values.password) ? 'green' : ''}
                                            />
                                          </span>
                                  Have 8 Characters minimum
                                </span>

                                      </div>
                                    </div>
                                  )}
                                  {errors.password ? <span className="signup_error_msg">{errors.password}</span> : null}
                                </div>
                              </div>

                            </div>
                            <div className="col-xs-6 col-sm-6 col-md-6">
                              <div className="form-group form-group2 mb-0">
                                <div className="col-xs-12 col-sm-12 col-md-12 signup-form-input-box">
                                  <div className="input-group mb-3">
                                    <input
                                      type="password"
                                      className="form-control lg-input inputplace inputplace1"
                                      name="password"
                                      placeholder="Enter Confirm Password"
                                      required=""
                                      value={values.password_confirmation}
                                      onChange={(e) => setFieldValue('password_confirmation', e.target.value)}
                                      autoComplete="new-password"
                                    />
                                    {/* <div className="input-group-prepend eyeipbox">
                                <FontAwesomeIcon icon={faEye} />
                            </div> */}
                                  </div>
                                  {errors.password_confirmation ? <span className="signup_error_msg">{errors.password_confirmation}</span> : null}
                                </div>

                              </div>
                            </div>
                          </div>
                          {/* --select catg field add--- */}




                          <div className="row ">
                            <div className="col-xs-12 col-sm-12 col-md-12 ">
                              <div className="form-group form-group2 mt-2 mb-4">
                                <label className="selectcatgfs">Select Organization / Firm Type</label>
                                <div className="row organization_box">
                                  <div className="col-xs-6 col-sm-6 col-md-6">
                                    <div className="col-xs-12 col-sm-12 col-md-12">
                                      <div onClick={(e) => setFieldValue('organization_type', 'CA')} className={values.organization_type === 'CA' ? "usertypouterbox active" : "usertypouterbox"}>
                                        <div className="media">
                                          <img src={values.organization_type === 'CA' ? CA_White : CA_Blue} width="22" alt="CA" className="align-self-center mr-2" />
                                          <div className="media-body">
                                            <label className="mb-0">
                                              <span className="catextfs active">
                                                I am a Professional (CA, Accountant, Tax Practitioner, GSTP)
                                                and Filing Returns for my Clients
                                          </span>
                                            </label>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="col-xs-6 col-sm-6 col-md-6">
                                    <div className="col-xs-12 col-sm-12 col-md-12">
                                      <div onClick={(e) => setFieldValue('organization_type', 'CORPORATE')} className={values.organization_type === 'CORPORATE' ? "usertypouterbox active" : "usertypouterbox"}>
                                        <div className="media">
                                          <img src={values.organization_type === 'CORPORATE' ? SME_White : SME_Blue} width="22" alt="CORPORATE" className="align-self-center mr-2" />
                                          <div className="media-body">
                                            <label className="mb-0">
                                              <span className="catextfs active">
                                                I am a Business (SME, Corporate, Enterprise)
                                                and Filing Return for my Business / Group Business
                                          </span>
                                            </label>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  {errors.organization_type ? <span className="signup_error_msg">{errors.organization_type}</span> : null}
                                </div>
                              </div>
                            </div>
                          </div>


                          {/* --select catg field add--- */}
                          <div className="form-group height-40 mb-3">
                            <div className="col-xs-12 col-sm-12 col-md-12 text-center">
                              <input
                                type="checkbox"
                                name="login"
                                required=""
                                checked={values.terms_and_conditions}
                                onChange={(e) => setFieldValue('terms_and_conditions', !values.terms_and_conditions)}
                              />
                              <span className="pl-1 keeplogin">
                                {' '}
                              I agree to the
                              {' '}
                                <Button
                                  variant="link"
                                  onClick={() => setShowTandC(true)}
                                  style={{
                                    padding: '0px', fontSize: '14px', display: 'contents',
                                    fontWeight: '500'
                                  }}
                                >
                                  Terms & Conditions
                              </Button>
                              </span>

                            </div>
                          </div>

                          <div className="form-group mb-3">
                            <div className="col-xs-12 col-sm-12 col-md-12 text-center">
                              <Button
                                type="submit"
                                bsPrefix="form-control btn red-btn semi-bold btnFont"
                                name="Sign Up"
                                disabled={!values.terms_and_conditions || loading}
                                style={{ width: '234px' }}
                              >
                                {loading ? (
                                  <>
                                    <Spinner
                                      as="span"
                                      animation="border"
                                      size="sm"
                                      role="status"
                                      aria-hidden="true"
                                    />
                                    {' '}
                                  Loading...
                                </>
                                ) : 'SIGN UP'}
                              </Button>

                            </div>
                          </div>

                          <div className="col-sm-12 col-xs-8 col-sm-12 col-md-12 col-md-offset-2 text-center padding-25 mtn-37">
                            <p className="ng-binding alsintextsiz">
                              <span className="pr-2">Already have an account?</span>
                              <Link className="sinintext" to={`${BASE_PATH}login`}> Sign In</Link>
                            </p>
                          </div>

                        </Form>
                      );
                    }}
                  </Formik>

                </div>

              </div>
            </div>
            <div className="col-sm-2 login-empty-container" />

          </div>
        )}
    </div>

  );
};

export default SignUpScreen;
