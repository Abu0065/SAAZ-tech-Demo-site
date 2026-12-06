const U = 'https://saazkuwait.com/wp-content/uploads/2026/06/'

export const clientLogos = [
  'image-2.jpg',
  ...Array.from({ length: 22 }, (_, i) => `WhatsApp-Image-2026-06-23-at-2.29.35-PM${i === 0 ? '' : `-${i + 1}`}.jpeg`),
].map((f, i) => ({ src: U + f, alt: `Client logo ${i + 1}` }))

const g = (names: string[]) => names.map((n) => ({ src: `${U}${n}.jpeg`, alt: n.replace(/_?2026\d+$/, '').replace(/_\d{12}$/, '').replace(/[_-]+/g, ' ').trim() }))

export const gallery = g([
  'WhatsApp-Image-2026-06-23-at-2.30.34-PM-1', 'WhatsApp-Image-2026-06-23-at-2.30.34-PM',
  'WhatsApp-Image-2026-06-23-at-2.30.32-PM-1', 'WhatsApp-Image-2026-06-23-at-2.30.33-PM-1',
  'WhatsApp-Image-2026-06-23-at-2.30.33-PM', 'WhatsApp-Image-2026-06-23-at-2.30.35-PM',
  'WhatsApp-Image-2026-06-23-at-2.30.35-PM-1', 'WhatsApp-Image-2026-06-23-at-2.30.32-PM',
  'Indian_engineers_in_server_room_202606171540', 'Indian_engineers_in_telecom_room_202606171540',
  'Indian_telecom_engineers_setup_rack_202606171540', 'Indian_telecom_engineers_working_202606171540',
  'Telecom_engineers_group_photo_site_202606171540', 'Telecom_engineers_in_warehouse_202606171540',
  'Telecom_engineers_planning_meeting_202606171540', 'Telecom_engineers_setting_up_BTS_202606171540',
  'Telecom_engineers_setting_up_CCTV_202606171540', 'Telecom_engineers_survey_site_202606171540',
  'Civil_foundation_work_tower_202606171540', 'Engineer_documenting_site_report_202606171540',
  'Engineers_at_telecom_site_202606171540', 'Engineers_checking_telecom_cabinet_202606171540',
  'Engineers_inspecting_tower_site_202606171540',
  'BTS_equipment_modules_on_rack_202606171551', 'Cable_routing_server_room_organized_202606171551',
  'Cable_routing_trays_on_ceiling_202606171551', 'Close-up_of_fiber_optic_cable_202606171551',
  'Data_center_with_glowing_server_202606171551', 'Engineer_checking_tower_anchor_bolt_202606171551',
  'Engineers_inspecting_telecom_tower_202606171551', 'Fiber_optic_fusion_splicer_in_202606171551',
  'Microwave_antennas_on_telecom_tower_202606171551', 'Microwave_relay_dish_on_platform_202606171551',
  'Modern_monopole_telecom_tower_designed_202606171551', 'Network_switches_in_data_center_202606171551',
  'Network_testing_device_server_rack_202606171551', 'Outdoor_telecom_cabinet_maintenance_202606171551',
  'Row_of_telecom_cabinets_arranged_202606171551', 'Rows_of_neatly_labeled_BTS_202606171551',
  'Telecom_tower_against_blue_sky_202606171551', 'Tower_foundation_under_construction_202606171551',
  'Wiring_and_surge_protection_devices_202606171551',
])
