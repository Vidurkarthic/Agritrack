import { Role } from './role.model';

export interface NavItem {
  label: string;
  icon: string;       // Bootstrap icon class, e.g. 'bi-house-door'
  path: string;       // child route path relative to the role root
  title: string;      // page heading shown in the content area
}

// Each role's sidebar. The first item is the role's home page.
export const ROLE_NAV: Record<Role, NavItem[]> = {
  FARMER: [
    { label: 'Dashboard',     icon: 'bi-house-door',      path: '',              title: 'Farmer Dashboard' },
    { label: 'My Profile',    icon: 'bi-person-badge',    path: 'profile',       title: 'My Profile' },
    { label: 'Consignments',  icon: 'bi-box-seam',        path: 'consignments',  title: 'My Consignments' },
    { label: 'Intake Receipts', icon: 'bi-receipt',       path: 'receipts',      title: 'Intake Receipts' },
    { label: 'Payments',      icon: 'bi-currency-rupee',  path: 'payments',      title: 'Payments' },
    { label: 'Notifications', icon: 'bi-bell',            path: 'notifications', title: 'Notifications' }
  ],
  WAREHOUSE: [
    { label: 'Dashboard',       icon: 'bi-house-door',    path: '',                title: 'Warehouse Dashboard' },
    { label: 'Storage Slots',   icon: 'bi-grid-3x3-gap',  path: 'slots',           title: 'Storage Slots' },
    { label: 'Condition Logs',  icon: 'bi-thermometer-half', path: 'conditions',   title: 'Cold-Chain Condition Logs' },
    { label: 'Stock Movements', icon: 'bi-arrow-left-right', path: 'movements',    title: 'Stock Movements' },
    { label: 'Notifications',   icon: 'bi-bell',          path: 'notifications',   title: 'Notifications' }
  ],
  DISPATCHER: [
    { label: 'Dashboard',         icon: 'bi-house-door',   path: '',              title: 'Dispatcher Dashboard' },
    { label: 'Consignments',      icon: 'bi-box-seam',     path: 'consignments',  title: 'Consignments' },
    { label: 'Routes',            icon: 'bi-signpost-split', path: 'routes',      title: 'Route Plans' },
    { label: 'Load Assignments',  icon: 'bi-boxes',        path: 'assignments',   title: 'Load Assignments' },
    { label: 'Delivery Manifests', icon: 'bi-clipboard-data', path: 'manifests',  title: 'Delivery Manifests' },
    { label: 'Route Conflicts',   icon: 'bi-exclamation-triangle', path: 'conflicts', title: 'Route Conflicts' },
    { label: 'Notifications',     icon: 'bi-bell',         path: 'notifications', title: 'Notifications' }
  ],
  DRIVER: [
    { label: 'Dashboard',     icon: 'bi-house-door',  path: '',              title: 'Driver Dashboard' },
    { label: 'My Manifests',  icon: 'bi-clipboard-check', path: 'manifests', title: 'My Delivery Manifests' },
    { label: 'Trip Log',      icon: 'bi-geo-alt',     path: 'trips',         title: 'Trip Log' },
    { label: 'Notifications', icon: 'bi-bell',        path: 'notifications', title: 'Notifications' }
  ],
  INSPECTOR: [
    { label: 'Dashboard',       icon: 'bi-house-door',     path: '',              title: 'Inspector Dashboard' },
    { label: 'Inspections',     icon: 'bi-search',         path: 'inspections',   title: 'Quality Inspections' },
    { label: 'Spoilage Records', icon: 'bi-x-octagon',     path: 'spoilage',      title: 'Spoilage Records' },
    { label: 'Certificates',    icon: 'bi-patch-check',    path: 'certificates',  title: 'Compliance Certificates' },
    { label: 'Notifications',   icon: 'bi-bell',           path: 'notifications', title: 'Notifications' }
  ],
  BUYER: [
    { label: 'Dashboard',     icon: 'bi-house-door',  path: '',              title: 'Buyer Dashboard' },
    { label: 'Manifests',     icon: 'bi-clipboard-data', path: 'manifests',  title: 'Incoming Manifests' },
    { label: 'My Receipts',   icon: 'bi-receipt',     path: 'receipts',      title: 'My Proof of Receipt' },
    { label: 'Notifications', icon: 'bi-bell',        path: 'notifications', title: 'Notifications' }
  ],
  ADMIN: [
    { label: 'Dashboard',     icon: 'bi-house-door',     path: '',              title: 'Admin Dashboard' },
    { label: 'Users',         icon: 'bi-people',         path: 'users',         title: 'User Management' },
    { label: 'Warehouses',    icon: 'bi-building',       path: 'warehouses',    title: 'Warehouse Registry' },
    { label: 'Vehicles',      icon: 'bi-truck',          path: 'vehicles',      title: 'Vehicle Registry' },
    { label: 'Reports',       icon: 'bi-graph-up',       path: 'reports',       title: 'Reports' },
    { label: 'KPIs',          icon: 'bi-speedometer2',   path: 'kpis',          title: 'KPIs' },
    { label: 'Audit Logs',    icon: 'bi-shield-lock',    path: 'audit-logs',    title: 'Audit Logs' },
    { label: 'Notifications', icon: 'bi-bell',           path: 'notifications', title: 'Notifications' }
  ],
  AUDITOR: [
    { label: 'Dashboard',     icon: 'bi-house-door',     path: '',              title: 'Auditor Dashboard' },
    { label: 'Audit Logs',    icon: 'bi-shield-lock',    path: 'audit-logs',    title: 'Audit Logs' },
    { label: 'Audit Packages', icon: 'bi-archive',       path: 'packages',      title: 'Audit Packages' },
    { label: 'Certificates',  icon: 'bi-patch-check',    path: 'certificates',  title: 'Compliance Certificates' },
    { label: 'Reports',       icon: 'bi-graph-up',       path: 'reports',       title: 'Reports' },
    { label: 'Notifications', icon: 'bi-bell',           path: 'notifications', title: 'Notifications' }
  ]
};
