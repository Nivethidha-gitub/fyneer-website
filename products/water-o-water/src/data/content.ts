import { Bell, ClipboardList, Clock, Droplets, MapPin, Route, Truck, Users, Layers } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface Feature { icon: LucideIcon; title: string; text: string; role: 'Everyone' | 'Customers' | 'Suppliers' | 'Riders' }

/** Only capabilities described for the product. Confirm against the live app before launch (see README). */
export const FEATURES: Feature[] = [
  { icon: Droplets, title: 'Order water cans', text: 'Choose how many cans you need and place the order from your phone.', role: 'Customers' },
  { icon: MapPin, title: 'Delivery address', text: 'Confirm where the water should be delivered.', role: 'Customers' },
  { icon: Clock, title: 'Preferred delivery time', text: 'Tell the supplier when you would like the delivery.', role: 'Customers' },
  { icon: Bell, title: 'Follow your delivery', text: 'See the status of your order as it moves from placed to delivered.', role: 'Customers' },
  { icon: ClipboardList, title: 'Order management', text: 'Suppliers see every incoming order in one list, with its status.', role: 'Suppliers' },
  { icon: Users, title: 'Customer management', text: 'Suppliers keep track of the customers they serve.', role: 'Suppliers' },
  { icon: Route, title: 'Delivery assignment', text: 'Suppliers hand orders to delivery riders.', role: 'Suppliers' },
  { icon: Truck, title: 'Rider delivery list', text: 'Riders see the deliveries assigned to them and mark each one delivered.', role: 'Riders' },
  { icon: Layers, title: 'One shared order record', text: 'Customers, suppliers and riders all work from the same order information.', role: 'Everyone' },
]

export interface Step { t: string; d: string }
export const FLOWS: { id: 'customer' | 'supplier' | 'rider'; role: string; lead: string; steps: Step[] }[] = [
  { id: 'customer', role: 'Customers', lead: 'Order water cans and follow the delivery.', steps: [
    { t: 'Choose the quantity', d: 'Pick how many water cans you need.' },
    { t: 'Confirm address and time', d: 'Check the delivery address and your preferred time.' },
    { t: 'Place the order', d: 'Send it to your supplier in one tap.' },
    { t: 'Follow the delivery', d: 'Watch the status change until the cans arrive.' },
  ] },
  { id: 'supplier', role: 'Suppliers', lead: 'Manage orders, customers and deliveries.', steps: [
    { t: 'Receive the order', d: 'New orders appear in your list with a status.' },
    { t: 'Review the details', d: 'See the quantity, the customer, the address and the time.' },
    { t: 'Assign a rider', d: 'Give the delivery to one of your riders.' },
    { t: 'Track it to done', d: 'Follow the order until it is marked delivered.' },
  ] },
  { id: 'rider', role: 'Riders', lead: 'Receive assignments and complete deliveries.', steps: [
    { t: 'Get your assignments', d: 'See the deliveries assigned to you.' },
    { t: 'Go to the next stop', d: 'Work through your list in order.' },
    { t: 'Deliver the cans', d: 'Hand the water to the customer.' },
    { t: 'Mark as delivered', d: 'Update the order so everyone sees it is done.' },
  ] },
]

export const FAQS: { q: string; a: string }[] = [
  { q: "What is Water'O'Water?", a: "Water'O'Water (WoW) is a water delivery app that connects customers, water suppliers and delivery riders in one system, from the first order to the doorstep." },
  { q: 'How do I order water?', a: 'Choose how many cans you need, confirm the delivery address and your preferred time, and place the order. You can then follow the delivery as it progresses.' },
  { q: 'Who is the app for?', a: 'There are three roles: customers who order water, suppliers who manage orders, customers and deliveries, and delivery riders who receive assignments and complete deliveries.' },
  { q: 'Where can I download the app?', a: 'The Download page shows the official links as soon as the app is published. Until then it says so clearly, and no unofficial links are listed.' },
  { q: 'How do I log in?', a: 'Open the Login page, choose your role (customer, supplier or rider) and continue to the sign-in for that role. Your supplier or administrator can tell you which role you have.' },
  { q: 'Who makes Water’O’Water?', a: 'Water’O’Water is a product of Fyneer Technologies, a software company based in Tamil Nadu, India.' },
  { q: 'How can I contact support?', a: 'Email support@fyneer.com or call +91 7200407409. Our details are on the Support page.' },
]
