export const SITE_ORIGIN="https://clearair.co.nz";
export const PUBLISHED_PATHS=["/","/about-us","/services","/class-a-b-removal","/contaminated-soil","/mould-remediation","/methamphetamine-decontamination","/light-demolition","/oversight-management","/contact-us"];
export const isProduction=process.env.VERCEL_ENV==="production";
export function canonical(path:string){return SITE_ORIGIN+(path==="/"?"/":path.replace(/\/+$/,"")+"/");}