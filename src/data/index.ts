import type { ModuleData } from '../types';
import { module0 } from './modules/module0';
import { module1 } from './modules/module1';
import { module2 } from './modules/module2';
import { module3 } from './modules/module3';
import { module4 } from './modules/module4';
import { module5 } from './modules/module5';
import { module6 } from './modules/module6';

export const modules: ModuleData[] = [
  module0,
  module1,
  module2,
  module3,
  module4,
  module5,
  module6
];

export function getModule(id: number): ModuleData | undefined {
  return modules.find(m => m.id === id);
}
