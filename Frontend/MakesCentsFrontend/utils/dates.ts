import { Month } from "@/types/month";

export const getCurrentMonth = (): Month => new Date().getMonth() + 2;

export const formatDate = (date: any): string => {
    //console.log("Date:", date);
    const year = date.year;
    const month = date.month;
    const day = date.day;
  
    return `${month}/${day}`;
  };
  