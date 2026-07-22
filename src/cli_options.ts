type OptionArraySetting = [string, string, string, string];

interface OptionObjectSetting {
  key: string;
  option: string;
  shortOption: string;
  defaultValue: string;
}


function cliOptionsWithArray(
  programArgs: Record<string, any>,
  optionsSettings: OptionArraySetting[],
  guardFn: (key:string,v:string|boolean)=>void,

): Record<string, string> {
  const optionsMap: Record<string, string> = {};
  optionsSettings.forEach((
    [key, option, 
     shortOption, defaultValue
    ]) => {
    optionsMap[key] = 
      programArgs[option] 
      ?? programArgs[shortOption] 
      ?? defaultValue;
    guardFn(key, optionsMap[key]);
  });
  return optionsMap;
}

function cliOptionsWithObject(
  programArgs: Record<string, any>,
  optionsSettings: OptionObjectSetting[],
  guardFn: (key:string,v:string|boolean)=>void,

): Record<string, string> {
  const optionsMap: Record<string, string> = {};
  optionsSettings.forEach((
    { key, option, 
      shortOption, defaultValue 
    }) => {
    optionsMap[key] = 
      programArgs[option] 
      ?? programArgs[shortOption] 
      ?? defaultValue;
    guardFn(key, optionsMap[key]);
  });
  return optionsMap;
}

export function cliOptions(
  programArgs: Record<string, any>,
  optionsSettings: OptionArraySetting[],
  guardFn: (key:string,v:string|boolean)=>void,
): Record<string, string>;
export function cliOptions(
  programArgs: Record<string, any>,
  optionsSettings: OptionObjectSetting[],
  guardFn: (key:string,v:string|boolean)=>void,
): Record<string, string>;
export function cliOptions(
  programArgs: Record<string, any>,
  optionsSettings: any,
  guardFn: (key:string,v:string|boolean)=>void,
): Record<string, string> {
  
  if (optionsSettings.length === 0) {
    return {};
  }

  const firstItem = optionsSettings[0];

  
  if (Array.isArray(firstItem)) {
    return cliOptionsWithArray(programArgs, optionsSettings, guardFn);
  }

  
  if (firstItem !== null && typeof firstItem === "object") {
    return cliOptionsWithObject(programArgs, optionsSettings, guardFn);
  }

  
  throw new Error("Formato inválido para optionsSettings. Use uma lista de Tuplas ou de Objetos.");
}
