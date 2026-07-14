type OptionArraySetting = [string, string, string, string];

interface OptionObjectSetting {
  key: string;
  primaryArg: string;
  secondaryArg: string;
  defaultValue: string;
}


function configOptionsWithArray(
  programArgs: Record<string, any>,
  optionsSettings: OptionArraySetting[],
): Record<string, string> {
  const optionsMap: Record<string, string> = {};
  optionsSettings.forEach(([key, primaryArg, secondaryArg, defaultValue]) => {
    optionsMap[key] = programArgs[primaryArg] ?? programArgs[secondaryArg] ?? defaultValue;
  });
  return optionsMap;
}

function configOptionsWithObject(
  programArgs: Record<string, any>,
  optionsSettings: OptionObjectSetting[],
): Record<string, string> {
  const optionsMap: Record<string, string> = {};
  optionsSettings.forEach(({ key, primaryArg, secondaryArg, defaultValue }) => {
    optionsMap[key] = programArgs[primaryArg] ?? programArgs[secondaryArg] ?? defaultValue;
  });
  return optionsMap;
}




export function configOptions(
  programArgs: Record<string, any>,
  optionsSettings: OptionArraySetting[]
): Record<string, string>;


export function configOptions(
  programArgs: Record<string, any>,
  optionsSettings: OptionObjectSetting[]
): Record<string, string>;


export function configOptions(
  programArgs: Record<string, any>,
  optionsSettings: any[]
): Record<string, string> {
  
  if (optionsSettings.length === 0) {
    return {};
  }

  const firstItem = optionsSettings[0];

  
  if (Array.isArray(firstItem)) {
    return configOptionsWithArray(programArgs, optionsSettings);
  }

  
  if (firstItem !== null && typeof firstItem === "object") {
    return configOptionsWithObject(programArgs, optionsSettings);
  }

  
  throw new Error("Formato inválido para optionsSettings. Use uma lista de Tuplas ou de Objetos.");
}
