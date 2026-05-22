export type Role =
  | 'FARMER'
  | 'WAREHOUSE'
  | 'DISPATCHER'
  | 'DRIVER'
  | 'INSPECTOR'
  | 'BUYER'
  | 'ADMIN'
  | 'AUDITOR';

export const ALL_ROLES: Role[] = [
  'FARMER', 'WAREHOUSE', 'DISPATCHER', 'DRIVER', 'INSPECTOR', 'BUYER', 'ADMIN', 'AUDITOR'
];

export const ROLE_HOME: Record<Role, string> = {
  FARMER: '/farmer',
  WAREHOUSE: '/warehouse',
  DISPATCHER: '/dispatcher',
  DRIVER: '/driver',
  INSPECTOR: '/inspector',
  BUYER: '/buyer',
  ADMIN: '/admin',
  AUDITOR: '/auditor'
};
