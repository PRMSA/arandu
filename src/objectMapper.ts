interface OptionObjectSetting {
  key: string;
  option: string;
  shortOption: string;
   defaultValue: string;
}


export function objectMapper(
  programArgs: Record<string, any>,
  optionsSettings: OptionObjectSetting[],
  guardFn: (key:string,v:string|boolean)=>void,

): Record<string, string> {
  const optionsMap: Record<string, string> = {};
  optionsSettings.forEach((
    { key, option, 
      shortOption,  defaultValue 
    }) => {
    optionsMap[key] = 
      programArgs[option] 
      ?? programArgs[shortOption]
      ??  defaultValue;
    guardFn(key, optionsMap[key]);
  });
  return optionsMap;
}
