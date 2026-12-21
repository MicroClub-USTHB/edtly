import { ARCHIVE_KEY } from "@/lib/stores/storage-keys";
import type { Season } from "./season";

export const seasonScript = (season: Season) =>
  `(function(){try{var r=document.documentElement,d=new Date(),p=function(n){return(n<10?"0":"")+n},t=d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate()),s=${JSON.stringify(season)},f=t<=s.classesEnd?"classes":s.breakEnd&&t<=s.breakEnd?"break":t<=s.lastExam?"exams":s.timetableOver?"after":"classes";r.dataset.season=f;if(f!=="classes"&&s.hasExams&&r.dataset.viewPinned===undefined)r.dataset.view="exams";if(localStorage.getItem(${JSON.stringify(ARCHIVE_KEY)})===s.term)r.dataset.archive=""}catch(e){}})()`;
