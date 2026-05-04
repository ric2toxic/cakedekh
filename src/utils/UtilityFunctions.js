/* eslint-disable import/prefer-default-export */
import moment from 'moment';
import { decodeToken } from "react-jwt";
import { BASE_PATH } from '../app/constants';

/**
 * Function to get assessment years
 * @return: [
    {2020: '2020-21'},
    {2021: '2021-22'},
   ]
 */
export function getAssessmentYears() {
  const AYs = [];
  let startYear = 2020;
  const currentYear = moment().format('YYYY');
  // eslint-disable-next-line no-unused-vars
  const currentMonth = moment().format('M');
  // const endYear = currentMonth > 3 ? parseInt(currentYear, 10) + 1 : parseInt(currentYear, 10);
  const endYear = parseInt(currentYear, 10);
  while (startYear <= endYear) {
    AYs.push({ label: `${startYear}-${(startYear + 1) % 100}`, value: startYear });
    startYear += 1;
  }

  return AYs;
}

export function getCurrentAssessmentYear() {
  const currentYear = moment().format('YYYY');
  const currentMonth = moment().format('M');
  if (currentMonth > 3) return parseInt(currentYear, 10);

  return parseInt(currentYear, 10) - 1;
}

export function getCurrentQuarter() {
  const currentMonth = moment().format('M');
  if (currentMonth > 3 && currentMonth <= 6) return 'Q1';
  if (currentMonth > 6 && currentMonth <= 9) return 'Q2';
  if (currentMonth > 9 && currentMonth <= 12) return 'Q3';
  return 'Q4';
}

export function isTokenValid() {
  const token = localStorage.getItem('etds-token');
  if (!token) return false;
  const decodedToken = decodeToken(token, { complete: true });
  if (!decodedToken || !decodedToken.payload) return false;
  const dateNow = new Date();
  if (decodedToken.payload.exp && decodedToken.payload.exp < Math.floor(dateNow.getTime() / 1000)) {
    return false;
  }
  return true;
}

export function saveRedirectUrl() {
  const loginPaths = [
    `${BASE_PATH}login`,
    `${BASE_PATH}signup`,
    `${BASE_PATH}verify`,
    `${BASE_PATH}forgetpass`,
    `${BASE_PATH}resetpass`,
  ];

  if (!loginPaths.includes(window.location.pathname)) {
    let data = { path: window.location.pathname + window.location.search, time: moment().add(1, 'hours').unix() };
    localStorage.setItem('redirect-url', JSON.stringify(data));
  }
}

export function getRedirectUrl() {
  let redirect_url = localStorage.getItem('redirect-url');
  if (!redirect_url) return false;

  redirect_url = JSON.parse(redirect_url);

  if (redirect_url.time > moment.unix()) return false;
  return redirect_url.path;

}

export function removeRedirectUrl() {
  localStorage.removeItem('redirect-url');
}

