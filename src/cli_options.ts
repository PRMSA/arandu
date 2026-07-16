type OptionArraySetting = [string, string, string, string];

interface OptionObjectSetting {
  key: string;
  primaryArg: string;
  secondaryArg: string;
  defaultValue: string;
}


function cliOptionsWithArray(
  programArgs: Record<string, any>,
  optionsSettings: OptionArraySetting[],
  guardFn: (key:string,v:string|boolean)=>void,

): Record<string, string> {
  const optionsMap: Record<string, string> = {};
  optionsSettings.forEach((
    [key, primaryArg, 
     secondaryArg, defaultValue
    ]) => {
    optionsMap[key] = 
      programArgs[primaryArg] 
      ?? programArgs[secondaryArg] 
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
    { key, primaryArg, 
      secondaryArg, defaultValue 
    }) => {
    optionsMap[key] = 
      programArgs[primaryArg] 
      ?? programArgs[secondaryArg] 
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
