import React, { useEffect, useState } from "react";

export default function useLocalStorage<T>(key: string, initialValue: T) {
  const sendValue = localStorage.getItem(key);
  let parsedValue : T;
  try {
     parsedValue = sendValue ? JSON.parse(sendValue) : initialValue;
  } catch (error) {
    console.log("Error parsing LocalStorage data:", error);
    parsedValue = initialValue;
  }
  const [value,setValue] = useState(parsedValue)

  useEffect(()=>{
    function handleStorageChange(){
        const savedValue  = localStorage.getItem(key);
        try{
            setValue(savedValue ?  JSON.parse(savedValue): initialValue)
        }
        catch(error){
            setValue(initialValue)
        }
    }
    window.addEventListener('local-storage',handleStorageChange)
    return () => window.removeEventListener('local-storage',handleStorageChange)

  },[key,initialValue])

  function updateValue(newValue:T){
    setValue(newValue)
    localStorage.setItem(key,JSON.stringify(newValue))
    window.dispatchEvent(new Event("local-storage")); //notify the browser that localstorage data has changed
  }
  return {value,updateValue};
}
