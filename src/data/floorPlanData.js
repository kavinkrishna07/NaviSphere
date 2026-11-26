/**
 * floorPlanData.js
 * SECE Campus Indoor Map — Floor Plan Data
 * NaviSphere SECE Prototype
 *
 * Exports:
 *  - BUILDINGS      : array of building descriptors
 *  - ROOM_TYPES     : style definitions keyed by room type
 *  - FLOOR_PLANS    : room layout data keyed by "buildingId_floor"
 *  - GRAPH_EDGES    : pathfinding adjacency list
 */

// ─────────────────────────────────────────────────────────────────────────────
// BUILDINGS
// ─────────────────────────────────────────────────────────────────────────────
export const BUILDINGS = [
  {
    id: 'main_block',
    name: 'Main Block',
    shortName: 'Main',
    icon: '🏛️',
    color: '#1A73E8',
    floors: ['G', '1', '2', '3'],
    description: 'Administrative & Academic hub',
  },
  {
    id: 'ai_ds_block',
    name: 'AI & DS Block',
    shortName: 'AI & DS',
    icon: '🤖',
    color: '#7C3AED',
    floors: ['G'],
    description: 'Artificial Intelligence & Data Science department',
  },
  {
    id: 'mechanical_block',
    name: 'Mechanical Block',
    shortName: 'Mech',
    icon: '⚙️',
    color: '#B45309',
    floors: ['G'],
    description: 'Mechanical Engineering department',
  },
  {
    id: 'auditorium',
    name: 'Auditorium & Guest Block',
    shortName: 'Auditorium',
    icon: '🎭',
    color: '#065F46',
    floors: ['1', '2', '3'],
    description: 'Events, auditorium and guest suites',
  },
  {
    id: 'amenity_centre',
    name: 'Amenity Centre',
    shortName: 'Amenity',
    icon: '🏪',
    color: '#9A3412',
    floors: ['G', '1'],
    description: 'Dining, fitness and student services',
  },
  {
    id: 'medical_centre',
    name: 'Medical Centre',
    shortName: 'Medical',
    icon: '🏥',
    color: '#B91C1C',
    floors: ['G'],
    description: 'Campus health centre',
  },
  {
    id: 'ncc_nss',
    name: 'NCC & NSS Block',
    shortName: 'NCC/NSS',
    icon: '🏅',
    color: '#1E3A5F',
    floors: ['G'],
    description: 'NCC & NSS activities block',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// ROOM_TYPES
// ─────────────────────────────────────────────────────────────────────────────
export const ROOM_TYPES = {
  office:    { fill: '#EFF6FF', stroke: '#93C5FD', textColor: '#1E40AF', label: 'Office' },
  lab:       { fill: '#F0FDF4', stroke: '#86EFAC', textColor: '#166534', label: 'Lab' },
  classroom: { fill: '#FEFCE8', stroke: '#FDE047', textColor: '#854D0E', label: 'Classroom' },
  library:   { fill: '#FFF7ED', stroke: '#FDBA74', textColor: '#9A3412', label: 'Library' },
  special:   { fill: '#FDF4FF', stroke: '#D8B4FE', textColor: '#7C3AED', label: 'Special' },
  coe:       { fill: '#FFF1F2', stroke: '#FDA4AF', textColor: '#BE123C', label: 'COE' },
  corridor:  { fill: '#F3F4F6', stroke: '#D1D5DB', textColor: '#6B7280', label: 'Corridor' },
  staircase: { fill: '#F1F5F9', stroke: '#94A3B8', textColor: '#475569', label: 'Staircase' },
  lift:      { fill: '#F5F3FF', stroke: '#C4B5FD', textColor: '#6D28D9', label: 'Lift' },
  restroom:  { fill: '#F0F9FF', stroke: '#7DD3FC', textColor: '#0369A1', label: 'Restroom' },
  entrance:  { fill: '#ECFDF5', stroke: '#6EE7B7', textColor: '#065F46', label: 'Entrance' },
  outdoor:   { fill: '#F7FEE7', stroke: '#BEF264', textColor: '#3F6212', label: 'Outdoor' },
  dining:    { fill: '#FEF3C7', stroke: '#FCD34D', textColor: '#92400E', label: 'Dining' },
  medical:   { fill: '#FFF1F2', stroke: '#FCA5A5', textColor: '#991B1B', label: 'Medical' },
};

// ─────────────────────────────────────────────────────────────────────────────
// FLOOR_PLANS
// ─────────────────────────────────────────────────────────────────────────────
export const FLOOR_PLANS = {

  // ── MAIN BLOCK ─ GROUND FLOOR ────────────────────────────────────────────
  main_block_G: {
    viewBox: '0 0 1400 900',
    rooms: [
      { id: 'mb_g_corridor',    name: 'Main Corridor',          shortName: 'Corridor',    type: 'corridor',  x: 40,   y: 400, w: 1320, h: 90,  description: 'Main horizontal circulation corridor', tags: ['circulation'] },
      { id: 'mb_g_entrance',    name: 'Portico & Entrance',     shortName: 'Entrance',    type: 'entrance',  x: 40,   y: 40,  w: 160,  h: 360, description: 'Main entrance portico and lobby',       tags: ['entry', 'lobby'] },
      { id: 'mb_g_reception',   name: 'Reception',              shortName: 'Reception',   type: 'office',    x: 210,  y: 40,  w: 185,  h: 135, description: 'Main block reception desk',              tags: ['admin'] },
      { id: 'mb_g_helpdesk',    name: 'Help Desk',              shortName: 'Help Desk',   type: 'office',    x: 210,  y: 185, w: 185,  h: 100, description: 'Student and visitor help desk',          tags: ['admin', 'service'] },
      { id: 'mb_g_waiting',     name: 'Waiting Area',           shortName: 'Waiting',     type: 'special',   x: 210,  y: 295, w: 185,  h: 95,  description: 'Public waiting area',                    tags: ['lounge'] },
      { id: 'mb_g_admission',   name: 'Admission Office',       shortName: 'Admission',   type: 'office',    x: 405,  y: 40,  w: 185,  h: 185, description: 'Student admission and enquiries',        tags: ['admin'] },
      { id: 'mb_g_admin',       name: 'Admin Office',           shortName: 'Admin',       type: 'office',    x: 405,  y: 235, w: 185,  h: 155, description: 'College administration office',          tags: ['admin'] },
      { id: 'mb_g_director',    name: 'Director Office',        shortName: 'Director',    type: 'office',    x: 600,  y: 40,  w: 185,  h: 185, description: 'Office of the Director',                 tags: ['admin', 'executive'] },
      { id: 'mb_g_principal',   name: 'Principal Office',       shortName: 'Principal',   type: 'office',    x: 600,  y: 235, w: 185,  h: 155, description: 'Office of the Principal',                tags: ['admin', 'executive'] },
      { id: 'mb_g_boardroom',   name: 'Board Room',             shortName: 'Board Room',  type: 'special',   x: 795,  y: 40,  w: 195,  h: 185, description: 'Board meetings and high-level discussions', tags: ['meeting'] },
      { id: 'mb_g_ignite',      name: 'IGNITE',                 shortName: 'IGNITE',      type: 'special',   x: 795,  y: 235, w: 195,  h: 155, description: 'IGNITE innovation and ideation space',   tags: ['innovation'] },
      { id: 'mb_g_coworking',   name: 'Coworking Spaces',       shortName: 'Coworking',   type: 'special',   x: 1000, y: 40,  w: 195,  h: 185, description: 'Open coworking area for students and faculty', tags: ['workspace'] },
      { id: 'mb_g_discussion',  name: 'Discussion Room',        shortName: 'Discussion',  type: 'special',   x: 1000, y: 235, w: 195,  h: 155, description: 'Group discussion and meeting room',      tags: ['meeting'] },
      { id: 'mb_g_library',     name: 'Library',                shortName: 'Library',     type: 'library',   x: 1205, y: 40,  w: 155,  h: 350, description: 'Main campus library',                    tags: ['library', 'study'] },
      { id: 'mb_g_cafe',        name: 'Café & Corridor',        shortName: 'Café',        type: 'dining',    x: 40,   y: 500, w: 195,  h: 155, description: 'Campus café and refreshment area',       tags: ['food', 'dining'] },
      { id: 'mb_g_atrium',      name: 'Central Atrium',         shortName: 'Atrium',      type: 'outdoor',   x: 40,   y: 665, w: 195,  h: 195, description: 'Open central atrium garden',             tags: ['outdoor', 'green'] },
      { id: 'mb_g_smartclass',  name: 'Smart Classroom',        shortName: 'Smart Class', type: 'classroom', x: 245,  y: 500, w: 185,  h: 155, description: 'Technology-enabled smart classroom',     tags: ['academic'] },
      { id: 'mb_g_hec',         name: 'Higher Education Centre',shortName: 'HEC',         type: 'special',   x: 245,  y: 665, w: 185,  h: 195, description: 'Higher education and research centre',   tags: ['academic', 'research'] },
      { id: 'mb_g_rapidproto',  name: 'Rapid Prototyping COE',  shortName: 'RP COE',      type: 'coe',       x: 440,  y: 500, w: 195,  h: 155, description: 'Centre of Excellence for Rapid Prototyping', tags: ['coe', 'fab'] },
      { id: 'mb_g_lasercutting',name: 'Laser Cutting Machine',  shortName: 'Laser Cut',   type: 'lab',       x: 440,  y: 665, w: 195,  h: 195, description: 'Laser cutting and fabrication lab',      tags: ['lab', 'fab'] },
      { id: 'mb_g_3dprinter',   name: '3D Printer Lab',         shortName: '3D Print',    type: 'lab',       x: 645,  y: 500, w: 185,  h: 155, description: 'Additive manufacturing and 3D printing',  tags: ['lab', 'fab'] },
      { id: 'mb_g_robotics',    name: 'Robotics (Mitsubishi)',   shortName: 'Robotics',    type: 'coe',       x: 645,  y: 665, w: 185,  h: 195, description: 'Robotics lab with Mitsubishi equipment',  tags: ['coe', 'robotics'] },
      { id: 'mb_g_restroom_m',  name: 'Restroom (M)',           shortName: 'WC (M)',      type: 'restroom',  x: 840,  y: 500, w: 110,  h: 145, description: 'Male restroom',                           tags: ['restroom'] },
      { id: 'mb_g_restroom_f',  name: 'Restroom (F)',           shortName: 'WC (F)',      type: 'restroom',  x: 840,  y: 655, w: 110,  h: 205, description: 'Female restroom',                         tags: ['restroom'] },
      { id: 'mb_g_stair1',      name: 'Staircase',              shortName: 'Stair 1',     type: 'staircase', x: 960,  y: 500, w: 120,  h: 155, description: 'Staircase to upper floors',               tags: ['circulation'] },
      { id: 'mb_g_stair2',      name: 'Staircase (South)',      shortName: 'Stair S',     type: 'staircase', x: 960,  y: 665, w: 120,  h: 195, description: 'South staircase to upper floors',         tags: ['circulation'] },
      { id: 'mb_g_lift',        name: 'Lift',                   shortName: 'Lift',        type: 'lift',      x: 1090, y: 500, w: 110,  h: 155, description: 'Passenger lift to all floors',            tags: ['circulation', 'accessible'] },
      { id: 'mb_g_sidecorr',   name: 'Side Corridor',           shortName: 'Side Corr',  type: 'corridor',  x: 1210, y: 500, w: 150,  h: 360, description: 'Side circulation corridor',               tags: ['circulation'] },
    ],
  },

  // ── MAIN BLOCK ─ FIRST FLOOR ─────────────────────────────────────────────
  main_block_1: {
    viewBox: '0 0 1400 900',
    rooms: [
      { id: 'mb_1_corridor',    name: 'First Floor Corridor',   shortName: 'Corridor',    type: 'corridor',  x: 40,   y: 400, w: 1320, h: 90,  description: 'First floor main corridor',               tags: ['circulation'] },
      { id: 'mb_1_stair_entry', name: 'Staircase (N)',          shortName: 'Stair N',     type: 'staircase', x: 40,   y: 40,  w: 150,  h: 360, description: 'North staircase entry',                   tags: ['circulation'] },
      { id: 'mb_1_cse_a',       name: 'II CSE - A',             shortName: 'II CSE-A',    type: 'classroom', x: 200,  y: 40,  w: 195,  h: 165, description: 'Second year CSE classroom A',             tags: ['academic', 'cse'] },
      { id: 'mb_1_cse_b',       name: 'II CSE - B',             shortName: 'II CSE-B',    type: 'classroom', x: 200,  y: 215, w: 195,  h: 175, description: 'Second year CSE classroom B',             tags: ['academic', 'cse'] },
      { id: 'mb_1_cse_c',       name: 'II CSE - C',             shortName: 'II CSE-C',    type: 'classroom', x: 405,  y: 40,  w: 195,  h: 165, description: 'Second year CSE classroom C',             tags: ['academic', 'cse'] },
      { id: 'mb_1_cse_d',       name: 'II CSE - D',             shortName: 'II CSE-D',    type: 'classroom', x: 405,  y: 215, w: 195,  h: 175, description: 'Second year CSE classroom D',             tags: ['academic', 'cse'] },
      { id: 'mb_1_makerspace',  name: 'Makerspace',             shortName: 'Makerspace',  type: 'lab',       x: 610,  y: 40,  w: 400,  h: 350, description: 'Open makerspace and fabrication hub',    tags: ['lab', 'fab', 'innovation'] },
      { id: 'mb_1_faculty',     name: 'Faculty Room',           shortName: 'Faculty',     type: 'office',    x: 1020, y: 40,  w: 175,  h: 155, description: 'Faculty common room',                     tags: ['staff'] },
      { id: 'mb_1_hod',         name: 'HOD Cabin',              shortName: 'HOD',         type: 'office',    x: 1020, y: 205, w: 175,  h: 185, description: 'Head of Department cabin',                tags: ['staff', 'executive'] },
      { id: 'mb_1_coworking',   name: 'Coworking Spaces',       shortName: 'Coworking',   type: 'special',   x: 1205, y: 40,  w: 155,  h: 350, description: 'First floor coworking area',              tags: ['workspace'] },
      { id: 'mb_1_stair_s',     name: 'Staircase (S)',          shortName: 'Stair S',     type: 'staircase', x: 40,   y: 500, w: 120,  h: 355, description: 'South staircase',                         tags: ['circulation'] },
      { id: 'mb_1_openlab',     name: 'Open Lab',               shortName: 'Open Lab',    type: 'lab',       x: 170,  y: 500, w: 265,  h: 170, description: 'Open-access student lab',                 tags: ['lab'] },
      { id: 'mb_1_seminar',     name: 'Seminar Hall',           shortName: 'Seminar',     type: 'special',   x: 170,  y: 680, w: 265,  h: 180, description: 'First floor seminar hall',                tags: ['academic', 'events'] },
      { id: 'mb_1_lab1',        name: 'Lab 1',                  shortName: 'Lab 1',       type: 'lab',       x: 445,  y: 500, w: 195,  h: 170, description: 'Computer lab 1',                          tags: ['lab'] },
      { id: 'mb_1_lab2',        name: 'Lab 2',                  shortName: 'Lab 2',       type: 'lab',       x: 445,  y: 680, w: 195,  h: 180, description: 'Computer lab 2',                          tags: ['lab'] },
      { id: 'mb_1_lab3',        name: 'Lab 3',                  shortName: 'Lab 3',       type: 'lab',       x: 650,  y: 500, w: 195,  h: 170, description: 'Computer lab 3',                          tags: ['lab'] },
      { id: 'mb_1_lab4',        name: 'Lab 4',                  shortName: 'Lab 4',       type: 'lab',       x: 650,  y: 680, w: 195,  h: 180, description: 'Computer lab 4',                          tags: ['lab'] },
      { id: 'mb_1_restroom_m',  name: 'Restroom (M)',           shortName: 'WC (M)',      type: 'restroom',  x: 855,  y: 500, w: 110,  h: 150, description: 'Male restroom',                           tags: ['restroom'] },
      { id: 'mb_1_restroom_f',  name: 'Restroom (F)',           shortName: 'WC (F)',      type: 'restroom',  x: 855,  y: 660, w: 110,  h: 200, description: 'Female restroom',                         tags: ['restroom'] },
      { id: 'mb_1_stair_e1',    name: 'Staircase',              shortName: 'Stair E1',    type: 'staircase', x: 975,  y: 500, w: 120,  h: 355, description: 'East staircase',                          tags: ['circulation'] },
      { id: 'mb_1_lift',        name: 'Lift',                   shortName: 'Lift',        type: 'lift',      x: 1105, y: 500, w: 110,  h: 150, description: 'Passenger lift',                          tags: ['circulation', 'accessible'] },
      { id: 'mb_1_sidecorr',   name: 'Side Corridor',           shortName: 'Side Corr',  type: 'corridor',  x: 1225, y: 500, w: 135,  h: 360, description: 'Side circulation corridor',               tags: ['circulation'] },
    ],
  },

  // ── MAIN BLOCK ─ SECOND FLOOR ────────────────────────────────────────────
  main_block_2: {
    viewBox: '0 0 1400 900',
    rooms: [
      { id: 'mb_2_corridor',    name: 'Second Floor Corridor',  shortName: 'Corridor',    type: 'corridor',  x: 40,   y: 400, w: 1320, h: 90,  description: 'Second floor main corridor',              tags: ['circulation'] },
      { id: 'mb_2_stair_n',     name: 'Staircase (N)',          shortName: 'Stair N',     type: 'staircase', x: 40,   y: 40,  w: 150,  h: 360, description: 'North staircase',                         tags: ['circulation'] },
      { id: 'mb_2_incubation',  name: 'Sri Eshwar Incubation Centre', shortName: 'Incubation', type: 'special', x: 200, y: 40,  w: 400,  h: 350, description: 'Sri Eshwar College Incubation Centre for startups', tags: ['innovation', 'startup'] },
      { id: 'mb_2_solar',       name: 'Solar Technology Lab',   shortName: 'Solar Lab',   type: 'lab',       x: 610,  y: 40,  w: 200,  h: 165, description: 'Solar energy technology research lab',    tags: ['lab', 'green'] },
      { id: 'mb_2_codestudio',  name: 'CODE Studio',            shortName: 'CODE',        type: 'coe',       x: 610,  y: 215, w: 200,  h: 175, description: 'CODE Studio centre of excellence',        tags: ['coe', 'coding'] },
      { id: 'mb_2_cce',         name: 'CCE Dept',               shortName: 'CCE',         type: 'office',    x: 820,  y: 40,  w: 195,  h: 165, description: 'Centre for Continuing Education department', tags: ['admin'] },
      { id: 'mb_2_cce_disc',    name: 'CCE Discussion Room',    shortName: 'CCE Disc',    type: 'special',   x: 820,  y: 215, w: 195,  h: 175, description: 'CCE department discussion room',          tags: ['meeting'] },
      { id: 'mb_2_faculty',     name: 'Faculty Room',           shortName: 'Faculty',     type: 'office',    x: 1025, y: 40,  w: 175,  h: 155, description: 'Faculty common room',                     tags: ['staff'] },
      { id: 'mb_2_hod',         name: 'HOD Cabin',              shortName: 'HOD',         type: 'office',    x: 1025, y: 205, w: 175,  h: 185, description: 'Head of Department cabin',                tags: ['staff', 'executive'] },
      { id: 'mb_2_lib_ext',     name: 'Library Extension',      shortName: 'Lib Ext',     type: 'library',   x: 1210, y: 40,  w: 150,  h: 350, description: 'Library extension and digital resources',  tags: ['library', 'study'] },
      { id: 'mb_2_stair_s',     name: 'Staircase (S)',          shortName: 'Stair S',     type: 'staircase', x: 40,   y: 500, w: 120,  h: 360, description: 'South staircase',                         tags: ['circulation'] },
      { id: 'mb_2_cls1',        name: 'Classroom SF-1',         shortName: 'SF-1',        type: 'classroom', x: 170,  y: 500, w: 200,  h: 170, description: 'Second floor classroom 1',                tags: ['academic'] },
      { id: 'mb_2_cls2',        name: 'Classroom SF-2',         shortName: 'SF-2',        type: 'classroom', x: 170,  y: 680, w: 200,  h: 180, description: 'Second floor classroom 2',                tags: ['academic'] },
      { id: 'mb_2_cls3',        name: 'Classroom SF-3',         shortName: 'SF-3',        type: 'classroom', x: 380,  y: 500, w: 200,  h: 170, description: 'Second floor classroom 3',                tags: ['academic'] },
      { id: 'mb_2_cls4',        name: 'Classroom SF-4',         shortName: 'SF-4',        type: 'classroom', x: 380,  y: 680, w: 200,  h: 180, description: 'Second floor classroom 4',                tags: ['academic'] },
      { id: 'mb_2_lab1',        name: 'Lab SF-1',               shortName: 'Lab SF-1',    type: 'lab',       x: 590,  y: 500, w: 200,  h: 170, description: 'Second floor lab 1',                      tags: ['lab'] },
      { id: 'mb_2_lab2',        name: 'Lab SF-2',               shortName: 'Lab SF-2',    type: 'lab',       x: 590,  y: 680, w: 200,  h: 180, description: 'Second floor lab 2',                      tags: ['lab'] },
      { id: 'mb_2_restroom_m',  name: 'Restroom (M)',           shortName: 'WC (M)',      type: 'restroom',  x: 800,  y: 500, w: 110,  h: 150, description: 'Male restroom',                           tags: ['restroom'] },
      { id: 'mb_2_restroom_f',  name: 'Restroom (F)',           shortName: 'WC (F)',      type: 'restroom',  x: 800,  y: 660, w: 110,  h: 200, description: 'Female restroom',                         tags: ['restroom'] },
      { id: 'mb_2_stair_e',     name: 'Staircase',              shortName: 'Stair E',     type: 'staircase', x: 920,  y: 500, w: 120,  h: 360, description: 'East staircase',                          tags: ['circulation'] },
      { id: 'mb_2_lift',        name: 'Lift',                   shortName: 'Lift',        type: 'lift',      x: 1050, y: 500, w: 110,  h: 150, description: 'Passenger lift',                          tags: ['circulation', 'accessible'] },
      { id: 'mb_2_sidecorr',   name: 'Side Corridor',           shortName: 'Side Corr',  type: 'corridor',  x: 1170, y: 500, w: 190,  h: 360, description: 'Side circulation corridor',               tags: ['circulation'] },
    ],
  },

  // ── MAIN BLOCK ─ THIRD FLOOR (IT CENTRE) ─────────────────────────────────
  main_block_3: {
    viewBox: '0 0 1400 900',
    rooms: [
      { id: 'mb_3_corridor',        name: 'Third Floor Corridor (IT Centre)', shortName: 'Corridor',       type: 'corridor',  x: 40,   y: 400, w: 1320, h: 90,  description: 'Third floor IT Centre main corridor', tags: ['circulation'] },
      { id: 'mb_3_stair_n',         name: 'Staircase (N)',                    shortName: 'Stair N',        type: 'staircase', x: 40,   y: 40,  w: 150,  h: 360, description: 'North staircase',                    tags: ['circulation'] },
      { id: 'mb_3_itcentre_lobby',  name: 'IT Centre Reception',              shortName: 'IT Reception',   type: 'entrance',  x: 200,  y: 40,  w: 195,  h: 155, description: 'IT Centre reception and lobby',       tags: ['entry'] },
      { id: 'mb_3_it_auditorium',   name: 'IT Auditorium',                    shortName: 'IT Auditorium',  type: 'special',   x: 200,  y: 205, w: 195,  h: 185, description: 'IT Centre mini auditorium',           tags: ['events', 'it'] },
      { id: 'mb_3_guest_suite',     name: 'Guest Suite',                      shortName: 'Guest Suite',    type: 'special',   x: 405,  y: 40,  w: 195,  h: 165, description: 'IT Centre guest suite',               tags: ['guest'] },
      { id: 'mb_3_datascience',     name: 'Data Science COE',                 shortName: 'DS COE',         type: 'coe',       x: 405,  y: 215, w: 195,  h: 175, description: 'Centre of Excellence for Data Science', tags: ['coe', 'data'] },
      { id: 'mb_3_informatica',     name: 'Informatica COE',                  shortName: 'Informatica',    type: 'coe',       x: 610,  y: 40,  w: 195,  h: 165, description: 'Informatica Centre of Excellence',    tags: ['coe', 'data'] },
      { id: 'mb_3_aiml',            name: 'AI & ML COE',                      shortName: 'AI & ML COE',   type: 'coe',       x: 610,  y: 215, w: 195,  h: 175, description: 'AI and Machine Learning COE',         tags: ['coe', 'ai'] },
      { id: 'mb_3_fsjava',          name: 'Full Stack Java COE',              shortName: 'FS Java COE',    type: 'coe',       x: 815,  y: 40,  w: 195,  h: 165, description: 'Full Stack Java Centre of Excellence', tags: ['coe', 'dev'] },
      { id: 'mb_3_iot',             name: 'Advanced IOT COE',                 shortName: 'IOT COE',        type: 'coe',       x: 815,  y: 215, w: 195,  h: 175, description: 'Advanced Internet of Things COE',     tags: ['coe', 'iot'] },
      { id: 'mb_3_cloud',           name: 'Cloud Technologies COE',           shortName: 'Cloud COE',      type: 'coe',       x: 1020, y: 40,  w: 175,  h: 165, description: 'Advanced Cloud Technologies COE',     tags: ['coe', 'cloud'] },
      { id: 'mb_3_sysnautix',       name: 'Sysnautix',                        shortName: 'Sysnautix',      type: 'special',   x: 1020, y: 215, w: 175,  h: 175, description: 'Sysnautix industry partner space',    tags: ['industry'] },
      { id: 'mb_3_gyanmatrix',      name: 'GYANMATRIX',                       shortName: 'GYANMATRIX',     type: 'special',   x: 1205, y: 40,  w: 155,  h: 170, description: 'GYANMATRIX training and development',  tags: ['training'] },
      { id: 'mb_3_cloudlab',        name: 'Cloud Lab',                        shortName: 'Cloud Lab',      type: 'lab',       x: 1205, y: 220, w: 155,  h: 170, description: 'Cloud computing hands-on lab',         tags: ['lab', 'cloud'] },
      { id: 'mb_3_stair_s',         name: 'Staircase (S)',                    shortName: 'Stair S',        type: 'staircase', x: 40,   y: 500, w: 120,  h: 360, description: 'South staircase',                    tags: ['circulation'] },
      { id: 'mb_3_iotlab',          name: 'IOT Lab',                          shortName: 'IOT Lab',        type: 'lab',       x: 170,  y: 500, w: 220,  h: 175, description: 'Internet of Things hands-on lab',     tags: ['lab', 'iot'] },
      { id: 'mb_3_eeelab',          name: 'EEE Lab / Mitsubishi Training',    shortName: 'EEE Lab',        type: 'lab',       x: 170,  y: 685, w: 220,  h: 175, description: 'Electrical Engineering lab with Mitsubishi training', tags: ['lab', 'eee'] },
      { id: 'mb_3_thermal',         name: 'Thermal Cutting Technology Lab',   shortName: 'Thermal Lab',    type: 'lab',       x: 400,  y: 500, w: 220,  h: 175, description: 'Thermal cutting technology lab',       tags: ['lab', 'mfg'] },
      { id: 'mb_3_advcloud',        name: 'Advanced Cloud Lab',               shortName: 'Adv Cloud Lab',  type: 'lab',       x: 400,  y: 685, w: 220,  h: 175, description: 'Advanced cloud computing lab',         tags: ['lab', 'cloud'] },
      { id: 'mb_3_lab1',            name: 'Research Lab 1',                   shortName: 'Research Lab 1', type: 'lab',       x: 630,  y: 500, w: 200,  h: 175, description: 'General research lab 1',              tags: ['lab', 'research'] },
      { id: 'mb_3_lab2',            name: 'Research Lab 2',                   shortName: 'Research Lab 2', type: 'lab',       x: 630,  y: 685, w: 200,  h: 175, description: 'General research lab 2',              tags: ['lab', 'research'] },
      { id: 'mb_3_restroom_m',      name: 'Restroom (M)',                     shortName: 'WC (M)',         type: 'restroom',  x: 840,  y: 500, w: 110,  h: 150, description: 'Male restroom',                       tags: ['restroom'] },
      { id: 'mb_3_restroom_f',      name: 'Restroom (F)',                     shortName: 'WC (F)',         type: 'restroom',  x: 840,  y: 660, w: 110,  h: 200, description: 'Female restroom',                     tags: ['restroom'] },
      { id: 'mb_3_stair_e',         name: 'Staircase (E)',                    shortName: 'Stair E',        type: 'staircase', x: 960,  y: 500, w: 120,  h: 360, description: 'East staircase',                      tags: ['circulation'] },
      { id: 'mb_3_lift',            name: 'Lift',                             shortName: 'Lift',           type: 'lift',      x: 1090, y: 500, w: 110,  h: 150, description: 'Passenger lift',                      tags: ['circulation', 'accessible'] },
      { id: 'mb_3_sidecorr',       name: 'Side Corridor',                     shortName: 'Side Corr',      type: 'corridor',  x: 1210, y: 500, w: 150,  h: 360, description: 'Side circulation corridor',           tags: ['circulation'] },
    ],
  },

  // ── AI & DS BLOCK ─ GROUND FLOOR ─────────────────────────────────────────
  ai_ds_block_G: {
    viewBox: '0 0 1400 900',
    rooms: [
      { id: 'ai_g_corridor',    name: 'AI & DS Block Corridor', shortName: 'Corridor',    type: 'corridor',  x: 40,   y: 400, w: 1320, h: 90,  description: 'Main corridor of AI & DS block',          tags: ['circulation'] },
      { id: 'ai_g_entrance',    name: 'AI & DS Block Entrance', shortName: 'Entrance',    type: 'entrance',  x: 40,   y: 40,  w: 200,  h: 360, description: 'Main entrance lobby of AI & DS block',   tags: ['entry'] },
      { id: 'ai_g_dept',        name: 'AI & DS Dept',           shortName: 'Dept Office', type: 'office',    x: 250,  y: 40,  w: 200,  h: 175, description: 'AI & DS department administrative office', tags: ['admin'] },
      { id: 'ai_g_research',    name: 'AI & DS Research Centre',shortName: 'Research',    type: 'special',   x: 250,  y: 225, w: 200,  h: 165, description: 'AI & Data Science research centre',       tags: ['research'] },
      { id: 'ai_g_ailab',       name: 'AI Lab',                 shortName: 'AI Lab',      type: 'lab',       x: 460,  y: 40,  w: 200,  h: 175, description: 'Artificial Intelligence hands-on lab',    tags: ['lab', 'ai'] },
      { id: 'ai_g_robolab',     name: 'AI Robo Space Lab',      shortName: 'Robo Lab',    type: 'coe',       x: 460,  y: 225, w: 200,  h: 165, description: 'AI Robotics space and COE',               tags: ['coe', 'robotics', 'ai'] },
      { id: 'ai_g_cviplab',     name: 'CV & IP Lab',            shortName: 'CV/IP Lab',   type: 'lab',       x: 670,  y: 40,  w: 200,  h: 175, description: 'Computer Vision & Image Processing lab',  tags: ['lab', 'ai', 'cv'] },
      { id: 'ai_g_datascience', name: 'Data Science Centre',    shortName: 'DS Centre',   type: 'coe',       x: 670,  y: 225, w: 200,  h: 165, description: 'Data Science centre of excellence',       tags: ['coe', 'data'] },
      { id: 'ai_g_disc_a',      name: 'Discussion Room A',      shortName: 'Disc A',      type: 'special',   x: 880,  y: 40,  w: 195,  h: 175, description: 'Discussion room A',                       tags: ['meeting'] },
      { id: 'ai_g_disc_b',      name: 'Discussion Room B',      shortName: 'Disc B',      type: 'special',   x: 880,  y: 225, w: 195,  h: 165, description: 'Discussion room B',                       tags: ['meeting'] },
      { id: 'ai_g_faculty',     name: 'Faculty Room',           shortName: 'Faculty',     type: 'office',    x: 1085, y: 40,  w: 175,  h: 175, description: 'Faculty common room',                     tags: ['staff'] },
      { id: 'ai_g_hod',         name: 'HOD Cabin',              shortName: 'HOD',         type: 'office',    x: 1085, y: 225, w: 175,  h: 165, description: 'Head of Department cabin',                tags: ['staff', 'executive'] },
      { id: 'ai_g_cse_aiml',    name: 'CSE AI & ML',            shortName: 'CSE AI&ML',   type: 'lab',       x: 1270, y: 40,  w: 90,   h: 360, description: 'CSE AI & ML specialisation lab',          tags: ['lab', 'ai', 'cse'] },
      { id: 'ai_g_lab1',        name: 'AI & DS Lab',            shortName: 'AI & DS Lab', type: 'lab',       x: 40,   y: 500, w: 220,  h: 360, description: 'AI & Data Science general lab',           tags: ['lab', 'ai', 'data'] },
      { id: 'ai_g_lab2',        name: 'ML Research Lab',        shortName: 'ML Lab',      type: 'lab',       x: 270,  y: 500, w: 220,  h: 360, description: 'Machine Learning research lab',           tags: ['lab', 'ml'] },
      { id: 'ai_g_seminar',     name: 'Seminar Hall',           shortName: 'Seminar',     type: 'special',   x: 500,  y: 500, w: 220,  h: 360, description: 'Seminar and presentation hall',           tags: ['events', 'academic'] },
      { id: 'ai_g_project',     name: 'Project Room',           shortName: 'Project Rm',  type: 'lab',       x: 730,  y: 500, w: 200,  h: 360, description: 'Student project work room',               tags: ['lab', 'project'] },
      { id: 'ai_g_restroom_m',  name: 'Restroom (M)',           shortName: 'WC (M)',      type: 'restroom',  x: 940,  y: 500, w: 110,  h: 170, description: 'Male restroom',                           tags: ['restroom'] },
      { id: 'ai_g_restroom_f',  name: 'Restroom (F)',           shortName: 'WC (F)',      type: 'restroom',  x: 940,  y: 680, w: 110,  h: 180, description: 'Female restroom',                         tags: ['restroom'] },
      { id: 'ai_g_stair',       name: 'Staircase',              shortName: 'Staircase',   type: 'staircase', x: 1060, y: 500, w: 120,  h: 360, description: 'Block staircase',                         tags: ['circulation'] },
      { id: 'ai_g_sidecorr',   name: 'Side Corridor',           shortName: 'Side Corr',  type: 'corridor',  x: 1190, y: 500, w: 170,  h: 360, description: 'Side corridor',                           tags: ['circulation'] },
    ],
  },

  // ── MECHANICAL BLOCK ─ GROUND FLOOR ──────────────────────────────────────
  mechanical_block_G: {
    viewBox: '0 0 1400 900',
    rooms: [
      { id: 'mech_g_corridor',  name: 'Mechanical Block Corridor', shortName: 'Corridor',    type: 'corridor',  x: 40,   y: 400, w: 1320, h: 90,  description: 'Main corridor of Mechanical block',      tags: ['circulation'] },
      { id: 'mech_g_entrance',  name: 'Mechanical Block Entrance', shortName: 'Entrance',    type: 'entrance',  x: 40,   y: 40,  w: 200,  h: 360, description: 'Main entrance lobby',                    tags: ['entry'] },
      { id: 'mech_g_auto',      name: 'Automotive Research Centre', shortName: 'Auto COE',   type: 'coe',       x: 250,  y: 40,  w: 220,  h: 360, description: 'Automotive Research Centre of Excellence', tags: ['coe', 'automotive'] },
      { id: 'mech_g_renault',   name: 'RENAULT Automotive Lab',   shortName: 'RENAULT Lab', type: 'coe',       x: 480,  y: 40,  w: 220,  h: 175, description: 'RENAULT industry-partnered automotive lab', tags: ['coe', 'automotive', 'industry'] },
      { id: 'mech_g_design',    name: 'Product Design Lab',        shortName: 'Design Lab',  type: 'lab',       x: 480,  y: 225, w: 220,  h: 165, description: 'Product design and CAD/CAM lab',          tags: ['lab', 'design'] },
      { id: 'mech_g_mfg1',      name: 'Manufacturing Tech Lab 1', shortName: 'MFG Lab 1',   type: 'lab',       x: 710,  y: 40,  w: 220,  h: 175, description: 'Manufacturing technology lab 1',          tags: ['lab', 'mfg'] },
      { id: 'mech_g_mfg2',      name: 'Manufacturing Tech Lab 2', shortName: 'MFG Lab 2',   type: 'lab',       x: 710,  y: 225, w: 220,  h: 165, description: 'Manufacturing technology lab 2',          tags: ['lab', 'mfg'] },
      { id: 'mech_g_som',       name: 'Strength of Materials Lab', shortName: 'SOM Lab',    type: 'lab',       x: 940,  y: 40,  w: 195,  h: 175, description: 'Strength of Materials testing lab',       tags: ['lab', 'mech'] },
      { id: 'mech_g_faculty',   name: 'Faculty Room',              shortName: 'Faculty',     type: 'office',    x: 940,  y: 225, w: 195,  h: 165, description: 'Faculty common room',                     tags: ['staff'] },
      { id: 'mech_g_hod',       name: 'HOD Cabin',                 shortName: 'HOD',         type: 'office',    x: 1145, y: 40,  w: 175,  h: 175, description: 'Head of Department cabin',                tags: ['staff', 'executive'] },
      { id: 'mech_g_sitout',    name: 'Sit Out Area',              shortName: 'Sit Out',     type: 'outdoor',   x: 1145, y: 225, w: 175,  h: 165, description: 'Outdoor sit-out area',                    tags: ['outdoor'] },
      { id: 'mech_g_side',      name: 'Side Block',                shortName: 'Side',        type: 'lab',       x: 1330, y: 40,  w: 30,   h: 360, description: 'Side utility block',                      tags: [] },
      { id: 'mech_g_lab1',      name: 'Workshop Lab',              shortName: 'Workshop',    type: 'lab',       x: 40,   y: 500, w: 265,  h: 360, description: 'General engineering workshop lab',        tags: ['lab', 'workshop'] },
      { id: 'mech_g_lab2',      name: 'Metrology Lab',             shortName: 'Metrology',   type: 'lab',       x: 315,  y: 500, w: 265,  h: 360, description: 'Metrology and measurement lab',           tags: ['lab', 'metrology'] },
      { id: 'mech_g_lab3',      name: 'Fluid Mechanics Lab',       shortName: 'Fluid Lab',   type: 'lab',       x: 590,  y: 500, w: 265,  h: 360, description: 'Fluid mechanics and hydraulics lab',      tags: ['lab', 'fluid'] },
      { id: 'mech_g_restroom_m',name: 'Restroom (M)',              shortName: 'WC (M)',      type: 'restroom',  x: 865,  y: 500, w: 110,  h: 170, description: 'Male restroom',                           tags: ['restroom'] },
      { id: 'mech_g_restroom_f',name: 'Restroom (F)',              shortName: 'WC (F)',      type: 'restroom',  x: 865,  y: 680, w: 110,  h: 180, description: 'Female restroom',                         tags: ['restroom'] },
      { id: 'mech_g_stair',     name: 'Staircase',                 shortName: 'Staircase',   type: 'staircase', x: 985,  y: 500, w: 120,  h: 360, description: 'Block staircase',                         tags: ['circulation'] },
      { id: 'mech_g_sidecorr', name: 'Side Corridor',               shortName: 'Side Corr',  type: 'corridor',  x: 1115, y: 500, w: 245,  h: 360, description: 'Side circulation corridor',               tags: ['circulation'] },
    ],
  },

  // ── AUDITORIUM ─ FIRST FLOOR ──────────────────────────────────────────────
  auditorium_1: {
    viewBox: '0 0 1400 900',
    rooms: [
      { id: 'aud_1_corridor',   name: 'Auditorium Corridor',    shortName: 'Corridor',    type: 'corridor',  x: 40,   y: 400, w: 1320, h: 90,  description: 'First floor corridor',                    tags: ['circulation'] },
      { id: 'aud_1_stair',      name: 'Staircase (N)',          shortName: 'Stair N',     type: 'staircase', x: 40,   y: 40,  w: 150,  h: 450, description: 'North staircase entry',                   tags: ['circulation'] },
      { id: 'aud_1_hall',       name: 'Auditorium First Floor (Main Hall)', shortName: 'Main Hall', type: 'special', x: 200, y: 40, w: 800, h: 450, description: 'Main auditorium hall seating area',  tags: ['events', 'auditorium'] },
      { id: 'aud_1_stage',      name: 'Stage Area',             shortName: 'Stage',       type: 'special',   x: 1010, y: 40,  w: 200,  h: 450, description: 'Main performance stage',                  tags: ['events', 'stage'] },
      { id: 'aud_1_control',    name: 'Control Room',           shortName: 'Control',     type: 'special',   x: 1220, y: 40,  w: 140,  h: 200, description: 'AV and lighting control room',            tags: ['technical'] },
      { id: 'aud_1_green',      name: 'Green Room',             shortName: 'Green Room',  type: 'special',   x: 1220, y: 250, w: 140,  h: 240, description: 'Artist green room and preparation area',  tags: ['events'] },
      { id: 'aud_1_lobby',      name: 'Auditorium Lobby',       shortName: 'Lobby',       type: 'entrance',  x: 200,  y: 500, w: 300,  h: 360, description: 'Auditorium entry lobby',                  tags: ['entry'] },
      { id: 'aud_1_interview',  name: 'Interview Hall',         shortName: 'Interview',   type: 'special',   x: 510,  y: 500, w: 265,  h: 360, description: 'Campus recruitment interview hall',       tags: ['placement'] },
      { id: 'aud_1_gd',         name: 'GD Hall',                shortName: 'GD Hall',     type: 'special',   x: 785,  y: 500, w: 265,  h: 360, description: 'Group discussion hall for placements',    tags: ['placement'] },
      { id: 'aud_1_restroom_m', name: 'Restroom (M)',           shortName: 'WC (M)',      type: 'restroom',  x: 1060, y: 500, w: 110,  h: 170, description: 'Male restroom',                           tags: ['restroom'] },
      { id: 'aud_1_restroom_f', name: 'Restroom (F)',           shortName: 'WC (F)',      type: 'restroom',  x: 1060, y: 680, w: 110,  h: 180, description: 'Female restroom',                         tags: ['restroom'] },
      { id: 'aud_1_stair_e',    name: 'Side Staircase',         shortName: 'Stair E',     type: 'staircase', x: 1180, y: 500, w: 180,  h: 360, description: 'East side staircase',                     tags: ['circulation'] },
    ],
  },

  // ── AUDITORIUM ─ SECOND FLOOR ─────────────────────────────────────────────
  auditorium_2: {
    viewBox: '0 0 1400 900',
    rooms: [
      { id: 'aud_2_corridor',   name: 'Auditorium 2F Corridor', shortName: 'Corridor',    type: 'corridor',  x: 40,   y: 400, w: 1320, h: 90,  description: 'Second floor corridor',                   tags: ['circulation'] },
      { id: 'aud_2_stair',      name: 'Staircase (N)',          shortName: 'Stair N',     type: 'staircase', x: 40,   y: 40,  w: 150,  h: 450, description: 'North staircase',                         tags: ['circulation'] },
      { id: 'aud_2_hall',       name: 'Auditorium Second Floor (Upper Tier)', shortName: 'Upper Tier', type: 'special', x: 200, y: 40, w: 1000, h: 450, description: 'Upper tier seating of auditorium', tags: ['events', 'auditorium'] },
      { id: 'aud_2_control',    name: 'Control & AV Room',      shortName: 'AV Control',  type: 'special',   x: 1210, y: 40,  w: 150,  h: 450, description: 'AV and broadcasting control room',        tags: ['technical'] },
      { id: 'aud_2_dining',     name: 'Guest Dining Hall',      shortName: 'Guest Dining',type: 'dining',    x: 200,  y: 500, w: 300,  h: 360, description: 'Guest dining hall',                       tags: ['dining', 'guest'] },
      { id: 'aud_2_stair_s',    name: 'Staircase (S)',          shortName: 'Stair S',     type: 'staircase', x: 510,  y: 500, w: 200,  h: 360, description: 'South staircase',                         tags: ['circulation'] },
      { id: 'aud_2_storage',    name: 'Storage',                shortName: 'Storage',     type: 'corridor',  x: 720,  y: 500, w: 200,  h: 360, description: 'General storage area',                    tags: ['utility'] },
      { id: 'aud_2_restroom_m', name: 'Restroom (M)',           shortName: 'WC (M)',      type: 'restroom',  x: 930,  y: 500, w: 110,  h: 170, description: 'Male restroom',                           tags: ['restroom'] },
      { id: 'aud_2_restroom_f', name: 'Restroom (F)',           shortName: 'WC (F)',      type: 'restroom',  x: 930,  y: 680, w: 110,  h: 180, description: 'Female restroom',                         tags: ['restroom'] },
      { id: 'aud_2_stair_e',    name: 'Side Staircase',         shortName: 'Stair E',     type: 'staircase', x: 1050, y: 500, w: 310,  h: 360, description: 'East side staircase',                     tags: ['circulation'] },
    ],
  },

  // ── AUDITORIUM ─ THIRD FLOOR (GUEST SUITES) ───────────────────────────────
  auditorium_3: {
    viewBox: '0 0 1400 900',
    rooms: [
      { id: 'aud_3_corridor',   name: 'Auditorium 3F Corridor', shortName: 'Corridor',    type: 'corridor',  x: 40,   y: 400, w: 1320, h: 90,  description: 'Third floor corridor',                    tags: ['circulation'] },
      { id: 'aud_3_stair',      name: 'Staircase (N)',          shortName: 'Stair N',     type: 'staircase', x: 40,   y: 40,  w: 150,  h: 450, description: 'North staircase',                         tags: ['circulation'] },
      { id: 'aud_3_suite1',     name: 'Guest Suite 1',          shortName: 'Suite 1',     type: 'special',   x: 200,  y: 40,  w: 280,  h: 220, description: 'VIP guest suite 1',                       tags: ['guest'] },
      { id: 'aud_3_suite2',     name: 'Guest Suite 2',          shortName: 'Suite 2',     type: 'special',   x: 490,  y: 40,  w: 280,  h: 220, description: 'VIP guest suite 2',                       tags: ['guest'] },
      { id: 'aud_3_suite3',     name: 'Guest Suite 3',          shortName: 'Suite 3',     type: 'special',   x: 780,  y: 40,  w: 280,  h: 220, description: 'VIP guest suite 3',                       tags: ['guest'] },
      { id: 'aud_3_lounge',     name: 'Guest Lounge',           shortName: 'Lounge',      type: 'special',   x: 1070, y: 40,  w: 290,  h: 220, description: 'Guest lounge and waiting area',           tags: ['guest', 'lounge'] },
      { id: 'aud_3_dining',     name: 'Guest Dining',           shortName: 'Dining',      type: 'dining',    x: 200,  y: 270, w: 600,  h: 120, description: 'Private guest dining area',               tags: ['dining', 'guest'] },
      { id: 'aud_3_stair_s',    name: 'Staircase (S)',          shortName: 'Stair S',     type: 'staircase', x: 40,   y: 500, w: 150,  h: 360, description: 'South staircase',                         tags: ['circulation'] },
      { id: 'aud_3_interview',  name: 'Interview Rooms',        shortName: 'Interview',   type: 'special',   x: 200,  y: 500, w: 400,  h: 360, description: 'Interview rooms for campus placements',   tags: ['placement'] },
      { id: 'aud_3_meeting',    name: 'Meeting Rooms',          shortName: 'Meeting Rms', type: 'special',   x: 610,  y: 500, w: 400,  h: 360, description: 'Meeting rooms for official use',          tags: ['meeting'] },
      { id: 'aud_3_restroom_m', name: 'Restroom (M)',           shortName: 'WC (M)',      type: 'restroom',  x: 1020, y: 500, w: 110,  h: 170, description: 'Male restroom',                           tags: ['restroom'] },
      { id: 'aud_3_restroom_f', name: 'Restroom (F)',           shortName: 'WC (F)',      type: 'restroom',  x: 1020, y: 680, w: 110,  h: 180, description: 'Female restroom',                         tags: ['restroom'] },
      { id: 'aud_3_stair_e',    name: 'Side Staircase',         shortName: 'Stair E',     type: 'staircase', x: 1140, y: 500, w: 220,  h: 360, description: 'East side staircase',                     tags: ['circulation'] },
    ],
  },

  // ── AMENITY CENTRE ─ GROUND FLOOR ────────────────────────────────────────
  amenity_centre_G: {
    viewBox: '0 0 1400 900',
    rooms: [
      { id: 'am_g_corridor',    name: 'Amenity Centre Corridor',shortName: 'Corridor',    type: 'corridor',  x: 40,   y: 400, w: 1320, h: 90,  description: 'Ground floor main corridor',               tags: ['circulation'] },
      { id: 'am_g_entrance',    name: 'Amenity Centre Entrance',shortName: 'Entrance',    type: 'entrance',  x: 40,   y: 40,  w: 200,  h: 360, description: 'Amenity Centre main entrance',            tags: ['entry'] },
      { id: 'am_g_dining',      name: 'Dining Hall',            shortName: 'Dining Hall', type: 'dining',    x: 250,  y: 40,  w: 400,  h: 350, description: 'Main student dining hall',                 tags: ['dining', 'food'] },
      { id: 'am_g_foodcourt',   name: 'Food Court',             shortName: 'Food Court',  type: 'dining',    x: 660,  y: 40,  w: 300,  h: 175, description: 'Multi-vendor food court',                  tags: ['dining', 'food'] },
      { id: 'am_g_billing',     name: 'Smart Billing Kiosk',    shortName: 'Billing',     type: 'special',   x: 660,  y: 225, w: 300,  h: 165, description: 'Self-service smart billing kiosks',       tags: ['service'] },
      { id: 'am_g_staff_dining',name: 'Staff Dining',           shortName: 'Staff Dining',type: 'dining',    x: 970,  y: 40,  w: 200,  h: 175, description: 'Dedicated staff dining area',              tags: ['dining', 'staff'] },
      { id: 'am_g_pantry',      name: 'Kitchen & Pantry',       shortName: 'Pantry',      type: 'dining',    x: 970,  y: 225, w: 200,  h: 165, description: 'Kitchen and pantry preparation area',     tags: ['food', 'utility'] },
      { id: 'am_g_storage',     name: 'Storage Area',           shortName: 'Storage',     type: 'corridor',  x: 1180, y: 40,  w: 180,  h: 350, description: 'General storage area',                    tags: ['utility'] },
      { id: 'am_g_kitchen',     name: 'Kitchen Preparation Area', shortName: 'Kitchen',   type: 'dining',    x: 40,   y: 500, w: 400,  h: 360, description: 'Main kitchen and food preparation area',  tags: ['food', 'kitchen'] },
      { id: 'am_g_serving',     name: 'Serving Area',           shortName: 'Serving',     type: 'dining',    x: 450,  y: 500, w: 300,  h: 360, description: 'Food serving and counter area',           tags: ['food', 'service'] },
      { id: 'am_g_restroom_m',  name: 'Restroom (M)',           shortName: 'WC (M)',      type: 'restroom',  x: 760,  y: 500, w: 110,  h: 170, description: 'Male restroom',                           tags: ['restroom'] },
      { id: 'am_g_restroom_f',  name: 'Restroom (F)',           shortName: 'WC (F)',      type: 'restroom',  x: 760,  y: 680, w: 110,  h: 180, description: 'Female restroom',                         tags: ['restroom'] },
      { id: 'am_g_stair',       name: 'Staircase',              shortName: 'Staircase',   type: 'staircase', x: 880,  y: 500, w: 120,  h: 360, description: 'Staircase to first floor',                 tags: ['circulation'] },
      { id: 'am_g_sidearea',    name: 'Side Area',              shortName: 'Side Area',   type: 'corridor',  x: 1010, y: 500, w: 350,  h: 360, description: 'Side utility and service area',           tags: ['utility', 'circulation'] },
    ],
  },

  // ── AMENITY CENTRE ─ FIRST FLOOR ─────────────────────────────────────────
  amenity_centre_1: {
    viewBox: '0 0 1400 900',
    rooms: [
      { id: 'am_1_corridor',      name: 'Amenity 1F Corridor',    shortName: 'Corridor',      type: 'corridor',  x: 40,   y: 400, w: 1320, h: 90,  description: 'First floor main corridor',               tags: ['circulation'] },
      { id: 'am_1_stair',         name: 'Staircase (N)',           shortName: 'Stair N',       type: 'staircase', x: 40,   y: 40,  w: 150,  h: 360, description: 'North staircase from ground floor',       tags: ['circulation'] },
      { id: 'am_1_supermarket',   name: 'Super Market',            shortName: 'Super Market',  type: 'special',   x: 200,  y: 40,  w: 280,  h: 360, description: 'Campus supermarket and convenience store', tags: ['shopping', 'service'] },
      { id: 'am_1_boys_parlour',  name: 'Boys Parlour',            shortName: 'Boys Parlour',  type: 'special',   x: 490,  y: 40,  w: 220,  h: 175, description: 'Boys grooming and parlour',               tags: ['service'] },
      { id: 'am_1_girls_parlour', name: 'Girls Parlour',           shortName: 'Girls Parlour', type: 'special',   x: 490,  y: 225, w: 220,  h: 165, description: 'Girls grooming and parlour',              tags: ['service'] },
      { id: 'am_1_indoor_games',  name: 'Indoor Games',            shortName: 'Indoor Games',  type: 'special',   x: 720,  y: 40,  w: 270,  h: 175, description: 'Indoor games and recreation area',        tags: ['recreation'] },
      { id: 'am_1_gym',           name: 'Fitness Centre (GYM)',    shortName: 'GYM',           type: 'special',   x: 720,  y: 225, w: 270,  h: 165, description: 'Campus fitness centre and gymnasium',     tags: ['fitness', 'recreation'] },
      { id: 'am_1_music',         name: 'Music Studio',            shortName: 'Music',         type: 'special',   x: 1000, y: 40,  w: 200,  h: 175, description: 'Music practice and recording studio',     tags: ['arts', 'culture'] },
      { id: 'am_1_guest',         name: 'Guest Suites',            shortName: 'Guest Suites',  type: 'special',   x: 1000, y: 225, w: 200,  h: 165, description: 'Guest accommodation suites',              tags: ['guest'] },
      { id: 'am_1_stair_e',       name: 'Staircase (E)',           shortName: 'Stair E',       type: 'staircase', x: 1210, y: 40,  w: 150,  h: 360, description: 'East staircase',                          tags: ['circulation'] },
      { id: 'am_1_hall',          name: 'Multi-Purpose Hall',      shortName: 'MPH',           type: 'special',   x: 40,   y: 500, w: 600,  h: 360, description: 'Multi-purpose hall for events',           tags: ['events', 'recreation'] },
      { id: 'am_1_restroom_m',    name: 'Restroom (M)',            shortName: 'WC (M)',        type: 'restroom',  x: 650,  y: 500, w: 110,  h: 170, description: 'Male restroom',                           tags: ['restroom'] },
      { id: 'am_1_restroom_f',    name: 'Restroom (F)',            shortName: 'WC (F)',        type: 'restroom',  x: 650,  y: 680, w: 110,  h: 180, description: 'Female restroom',                         tags: ['restroom'] },
      { id: 'am_1_storage',       name: 'Storage',                 shortName: 'Storage',       type: 'corridor',  x: 770,  y: 500, w: 200,  h: 360, description: 'Storage area',                            tags: ['utility'] },
      { id: 'am_1_sidecorr',     name: 'Side Corridor',             shortName: 'Side Corr',     type: 'corridor',  x: 980,  y: 500, w: 380,  h: 360, description: 'Side circulation corridor',               tags: ['circulation'] },
    ],
  },

  // ── MEDICAL CENTRE ─ GROUND FLOOR ────────────────────────────────────────
  medical_centre_G: {
    viewBox: '0 0 1400 900',
    rooms: [
      { id: 'med_g_corridor',   name: 'Medical Centre Corridor', shortName: 'Corridor',    type: 'corridor',  x: 40,   y: 400, w: 1320, h: 90,  description: 'Medical centre main corridor',             tags: ['circulation'] },
      { id: 'med_g_entrance',   name: 'Medical Centre Entrance', shortName: 'Entrance',    type: 'entrance',  x: 40,   y: 40,  w: 200,  h: 360, description: 'Medical centre main entrance',            tags: ['entry'] },
      { id: 'med_g_reception',  name: 'Medical Reception',       shortName: 'Reception',   type: 'medical',   x: 250,  y: 40,  w: 280,  h: 170, description: 'Patient reception and registration',      tags: ['medical'] },
      { id: 'med_g_waiting',    name: 'Waiting Room',            shortName: 'Waiting',     type: 'medical',   x: 250,  y: 220, w: 280,  h: 170, description: 'Patient waiting room',                    tags: ['medical'] },
      { id: 'med_g_clinic1',    name: 'Clinic Room 1',           shortName: 'Clinic 1',    type: 'medical',   x: 540,  y: 40,  w: 220,  h: 170, description: 'General clinic consultation room 1',      tags: ['medical'] },
      { id: 'med_g_clinic2',    name: 'Clinic Room 2',           shortName: 'Clinic 2',    type: 'medical',   x: 540,  y: 220, w: 220,  h: 170, description: 'General clinic consultation room 2',      tags: ['medical'] },
      { id: 'med_g_doctor',     name: "Doctor's Office",          shortName: "Doctor",     type: 'medical',   x: 770,  y: 40,  w: 220,  h: 170, description: "Campus doctor's consultation office",    tags: ['medical'] },
      { id: 'med_g_pharmacy',   name: 'Pharmacy',                shortName: 'Pharmacy',    type: 'medical',   x: 770,  y: 220, w: 220,  h: 170, description: 'On-campus pharmacy and dispensary',       tags: ['medical', 'pharmacy'] },
      { id: 'med_g_ward',       name: 'Observation Ward',        shortName: 'Ward',        type: 'medical',   x: 1000, y: 40,  w: 360,  h: 350, description: 'Patient observation and rest ward',       tags: ['medical'] },
      { id: 'med_g_rest',       name: 'Patient Rest Area',       shortName: 'Rest Area',   type: 'medical',   x: 40,   y: 500, w: 600,  h: 360, description: 'Patient rest and recovery area',          tags: ['medical'] },
      { id: 'med_g_restroom',   name: 'Restroom',                shortName: 'Restroom',    type: 'restroom',  x: 650,  y: 500, w: 200,  h: 360, description: 'Medical centre restroom',                 tags: ['restroom'] },
      { id: 'med_g_storage',    name: 'Medical Storage',         shortName: 'Storage',     type: 'corridor',  x: 860,  y: 500, w: 500,  h: 360, description: 'Medical supplies and equipment storage',  tags: ['utility', 'medical'] },
    ],
  },

  // ── NCC & NSS BLOCK ─ GROUND FLOOR ───────────────────────────────────────
  ncc_nss_G: {
    viewBox: '0 0 1400 900',
    rooms: [
      { id: 'ncc_g_corridor',    name: 'NCC & NSS Corridor',    shortName: 'Corridor',    type: 'corridor',  x: 40,   y: 400, w: 1320, h: 90,  description: 'Main corridor of NCC & NSS block',        tags: ['circulation'] },
      { id: 'ncc_g_entrance',    name: 'NCC & NSS Block Entrance', shortName: 'Entrance', type: 'entrance',  x: 40,   y: 40,  w: 200,  h: 360, description: 'NCC & NSS block main entrance',           tags: ['entry'] },
      { id: 'ncc_g_ncc_office',  name: 'NCC Office',            shortName: 'NCC Office',  type: 'office',    x: 250,  y: 40,  w: 280,  h: 170, description: 'National Cadet Corps office',             tags: ['ncc', 'admin'] },
      { id: 'ncc_g_nss_office',  name: 'NSS Office',            shortName: 'NSS Office',  type: 'office',    x: 250,  y: 220, w: 280,  h: 170, description: 'National Service Scheme office',          tags: ['nss', 'admin'] },
      { id: 'ncc_g_hall',        name: 'Activity Hall',         shortName: 'Activity Hall',type: 'special',  x: 540,  y: 40,  w: 400,  h: 350, description: 'Multi-purpose activity hall',             tags: ['ncc', 'nss', 'events'] },
      { id: 'ncc_g_storage',     name: 'Equipment Storage',     shortName: 'Equipment',   type: 'corridor',  x: 950,  y: 40,  w: 200,  h: 175, description: 'NCC/NSS equipment and gear storage',      tags: ['utility', 'ncc'] },
      { id: 'ncc_g_meeting',     name: 'Meeting Room',          shortName: 'Meeting',     type: 'special',   x: 950,  y: 225, w: 200,  h: 165, description: 'Meeting and briefing room',               tags: ['meeting'] },
      { id: 'ncc_g_ext',         name: 'Office Extension',      shortName: 'Office Ext',  type: 'office',    x: 1160, y: 40,  w: 200,  h: 350, description: 'Administrative office extension',         tags: ['admin'] },
      { id: 'ncc_g_multi',       name: 'Multi-Purpose Area',    shortName: 'Multi Area',  type: 'special',   x: 40,   y: 500, w: 600,  h: 360, description: 'Large multi-purpose training area',       tags: ['ncc', 'nss', 'events'] },
      { id: 'ncc_g_restroom_m',  name: 'Restroom (M)',          shortName: 'WC (M)',      type: 'restroom',  x: 650,  y: 500, w: 110,  h: 170, description: 'Male restroom',                           tags: ['restroom'] },
      { id: 'ncc_g_restroom_f',  name: 'Restroom (F)',          shortName: 'WC (F)',      type: 'restroom',  x: 650,  y: 680, w: 110,  h: 180, description: 'Female restroom',                         tags: ['restroom'] },
      { id: 'ncc_g_storage2',    name: 'Storage 2',             shortName: 'Storage 2',   type: 'corridor',  x: 770,  y: 500, w: 590,  h: 360, description: 'Secondary storage and utility area',      tags: ['utility'] },
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// GRAPH_EDGES  (pathfinding adjacency list)
// ─────────────────────────────────────────────────────────────────────────────
// type: "door" | "corridor" | "stairs" | "lift"
// distance: approximate traversal cost (metres equivalent)

export const GRAPH_EDGES = [
  // ── Main Block G — room ↔ corridor ───────────────────────────────────────
  { from: 'mb_g_entrance',    to: 'mb_g_corridor',    distance: 10, type: 'corridor' },
  { from: 'mb_g_reception',   to: 'mb_g_corridor',    distance: 12, type: 'door' },
  { from: 'mb_g_helpdesk',    to: 'mb_g_corridor',    distance: 12, type: 'door' },
  { from: 'mb_g_waiting',     to: 'mb_g_corridor',    distance: 12, type: 'door' },
  { from: 'mb_g_admission',   to: 'mb_g_corridor',    distance: 14, type: 'door' },
  { from: 'mb_g_admin',       to: 'mb_g_corridor',    distance: 14, type: 'door' },
  { from: 'mb_g_director',    to: 'mb_g_corridor',    distance: 14, type: 'door' },
  { from: 'mb_g_principal',   to: 'mb_g_corridor',    distance: 14, type: 'door' },
  { from: 'mb_g_boardroom',   to: 'mb_g_corridor',    distance: 14, type: 'door' },
  { from: 'mb_g_ignite',      to: 'mb_g_corridor',    distance: 14, type: 'door' },
  { from: 'mb_g_coworking',   to: 'mb_g_corridor',    distance: 14, type: 'door' },
  { from: 'mb_g_discussion',  to: 'mb_g_corridor',    distance: 14, type: 'door' },
  { from: 'mb_g_library',     to: 'mb_g_corridor',    distance: 10, type: 'door' },
  { from: 'mb_g_cafe',        to: 'mb_g_corridor',    distance: 10, type: 'corridor' },
  { from: 'mb_g_smartclass',  to: 'mb_g_corridor',    distance: 10, type: 'door' },
  { from: 'mb_g_rapidproto',  to: 'mb_g_corridor',    distance: 10, type: 'door' },
  { from: 'mb_g_3dprinter',   to: 'mb_g_corridor',    distance: 10, type: 'door' },
  { from: 'mb_g_restroom_m',  to: 'mb_g_corridor',    distance: 8,  type: 'door' },
  { from: 'mb_g_restroom_f',  to: 'mb_g_corridor',    distance: 8,  type: 'door' },
  { from: 'mb_g_stair1',      to: 'mb_g_corridor',    distance: 5,  type: 'corridor' },
  { from: 'mb_g_stair2',      to: 'mb_g_corridor',    distance: 5,  type: 'corridor' },
  { from: 'mb_g_lift',        to: 'mb_g_corridor',    distance: 5,  type: 'corridor' },
  { from: 'mb_g_sidecorr',    to: 'mb_g_corridor',    distance: 8,  type: 'corridor' },

  // ── Main Block G — adjacent room doors ───────────────────────────────────
  { from: 'mb_g_reception',   to: 'mb_g_helpdesk',    distance: 5,  type: 'door' },
  { from: 'mb_g_helpdesk',    to: 'mb_g_waiting',     distance: 4,  type: 'door' },
  { from: 'mb_g_admission',   to: 'mb_g_admin',        distance: 5,  type: 'door' },
  { from: 'mb_g_director',    to: 'mb_g_principal',   distance: 5,  type: 'door' },
  { from: 'mb_g_cafe',        to: 'mb_g_atrium',      distance: 6,  type: 'door' },
  { from: 'mb_g_smartclass',  to: 'mb_g_hec',         distance: 6,  type: 'door' },
  { from: 'mb_g_rapidproto',  to: 'mb_g_lasercutting',distance: 6,  type: 'door' },
  { from: 'mb_g_3dprinter',   to: 'mb_g_robotics',    distance: 6,  type: 'door' },
  { from: 'mb_g_stair1',      to: 'mb_g_lift',        distance: 6,  type: 'corridor' },
  { from: 'mb_g_sidecorr',    to: 'mb_g_library',     distance: 8,  type: 'door' },

  // ── Cross-floor: Main Block G → 1 (stairs) ───────────────────────────────
  { from: 'mb_g_stair1',      to: 'mb_1_stair_e1',   distance: 30, type: 'stairs' },
  { from: 'mb_g_stair2',      to: 'mb_1_stair_s',    distance: 30, type: 'stairs' },
  { from: 'mb_g_entrance',    to: 'mb_1_stair_entry', distance: 30, type: 'stairs' },

  // ── Cross-floor: Main Block 1 → 2 (stairs) ───────────────────────────────
  { from: 'mb_1_stair_e1',    to: 'mb_2_stair_e',    distance: 30, type: 'stairs' },
  { from: 'mb_1_stair_s',     to: 'mb_2_stair_s',    distance: 30, type: 'stairs' },
  { from: 'mb_1_stair_entry', to: 'mb_2_stair_n',    distance: 30, type: 'stairs' },

  // ── Cross-floor: Main Block 2 → 3 (stairs) ───────────────────────────────
  { from: 'mb_2_stair_e',     to: 'mb_3_stair_e',    distance: 30, type: 'stairs' },
  { from: 'mb_2_stair_s',     to: 'mb_3_stair_s',    distance: 30, type: 'stairs' },
  { from: 'mb_2_stair_n',     to: 'mb_3_stair_n',    distance: 30, type: 'stairs' },

  // ── Cross-floor: Main Block lifts (G→1→2→3) ──────────────────────────────
  { from: 'mb_g_lift',        to: 'mb_1_lift',        distance: 20, type: 'lift' },
  { from: 'mb_1_lift',        to: 'mb_2_lift',        distance: 20, type: 'lift' },
  { from: 'mb_2_lift',        to: 'mb_3_lift',        distance: 20, type: 'lift' },

  // ── Main Block 1 — room ↔ corridor ───────────────────────────────────────
  { from: 'mb_1_stair_entry', to: 'mb_1_corridor',   distance: 5,  type: 'corridor' },
  { from: 'mb_1_cse_a',       to: 'mb_1_corridor',   distance: 10, type: 'door' },
  { from: 'mb_1_cse_b',       to: 'mb_1_corridor',   distance: 10, type: 'door' },
  { from: 'mb_1_cse_c',       to: 'mb_1_corridor',   distance: 10, type: 'door' },
  { from: 'mb_1_cse_d',       to: 'mb_1_corridor',   distance: 10, type: 'door' },
  { from: 'mb_1_makerspace',  to: 'mb_1_corridor',   distance: 12, type: 'door' },
  { from: 'mb_1_faculty',     to: 'mb_1_corridor',   distance: 10, type: 'door' },
  { from: 'mb_1_hod',         to: 'mb_1_corridor',   distance: 10, type: 'door' },
  { from: 'mb_1_coworking',   to: 'mb_1_corridor',   distance: 10, type: 'door' },
  { from: 'mb_1_stair_s',     to: 'mb_1_corridor',   distance: 5,  type: 'corridor' },
  { from: 'mb_1_openlab',     to: 'mb_1_corridor',   distance: 10, type: 'door' },
  { from: 'mb_1_seminar',     to: 'mb_1_corridor',   distance: 10, type: 'door' },
  { from: 'mb_1_lab1',        to: 'mb_1_corridor',   distance: 10, type: 'door' },
  { from: 'mb_1_lab2',        to: 'mb_1_corridor',   distance: 10, type: 'door' },
  { from: 'mb_1_lab3',        to: 'mb_1_corridor',   distance: 10, type: 'door' },
  { from: 'mb_1_lab4',        to: 'mb_1_corridor',   distance: 10, type: 'door' },
  { from: 'mb_1_restroom_m',  to: 'mb_1_corridor',   distance: 8,  type: 'door' },
  { from: 'mb_1_restroom_f',  to: 'mb_1_corridor',   distance: 8,  type: 'door' },
  { from: 'mb_1_stair_e1',    to: 'mb_1_corridor',   distance: 5,  type: 'corridor' },
  { from: 'mb_1_lift',        to: 'mb_1_corridor',   distance: 5,  type: 'corridor' },
  { from: 'mb_1_sidecorr',    to: 'mb_1_corridor',   distance: 8,  type: 'corridor' },

  // ── Main Block 2 — room ↔ corridor ───────────────────────────────────────
  { from: 'mb_2_stair_n',     to: 'mb_2_corridor',   distance: 5,  type: 'corridor' },
  { from: 'mb_2_incubation',  to: 'mb_2_corridor',   distance: 12, type: 'door' },
  { from: 'mb_2_solar',       to: 'mb_2_corridor',   distance: 10, type: 'door' },
  { from: 'mb_2_codestudio',  to: 'mb_2_corridor',   distance: 10, type: 'door' },
  { from: 'mb_2_cce',         to: 'mb_2_corridor',   distance: 10, type: 'door' },
  { from: 'mb_2_cce_disc',    to: 'mb_2_corridor',   distance: 10, type: 'door' },
  { from: 'mb_2_faculty',     to: 'mb_2_corridor',   distance: 10, type: 'door' },
  { from: 'mb_2_hod',         to: 'mb_2_corridor',   distance: 10, type: 'door' },
  { from: 'mb_2_lib_ext',     to: 'mb_2_corridor',   distance: 10, type: 'door' },
  { from: 'mb_2_stair_s',     to: 'mb_2_corridor',   distance: 5,  type: 'corridor' },
  { from: 'mb_2_cls1',        to: 'mb_2_corridor',   distance: 10, type: 'door' },
  { from: 'mb_2_cls2',        to: 'mb_2_corridor',   distance: 10, type: 'door' },
  { from: 'mb_2_cls3',        to: 'mb_2_corridor',   distance: 10, type: 'door' },
  { from: 'mb_2_cls4',        to: 'mb_2_corridor',   distance: 10, type: 'door' },
  { from: 'mb_2_lab1',        to: 'mb_2_corridor',   distance: 10, type: 'door' },
  { from: 'mb_2_lab2',        to: 'mb_2_corridor',   distance: 10, type: 'door' },
  { from: 'mb_2_restroom_m',  to: 'mb_2_corridor',   distance: 8,  type: 'door' },
  { from: 'mb_2_restroom_f',  to: 'mb_2_corridor',   distance: 8,  type: 'door' },
  { from: 'mb_2_stair_e',     to: 'mb_2_corridor',   distance: 5,  type: 'corridor' },
  { from: 'mb_2_lift',        to: 'mb_2_corridor',   distance: 5,  type: 'corridor' },
  { from: 'mb_2_sidecorr',    to: 'mb_2_corridor',   distance: 8,  type: 'corridor' },

  // ── Main Block 3 — room ↔ corridor ───────────────────────────────────────
  { from: 'mb_3_stair_n',       to: 'mb_3_corridor', distance: 5,  type: 'corridor' },
  { from: 'mb_3_itcentre_lobby',to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_it_auditorium', to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_guest_suite',   to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_datascience',   to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_informatica',   to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_aiml',          to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_fsjava',        to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_iot',           to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_cloud',         to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_sysnautix',     to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_gyanmatrix',    to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_cloudlab',      to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_stair_s',       to: 'mb_3_corridor', distance: 5,  type: 'corridor' },
  { from: 'mb_3_iotlab',        to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_eeelab',        to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_thermal',       to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_advcloud',      to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_lab1',          to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_lab2',          to: 'mb_3_corridor', distance: 10, type: 'door' },
  { from: 'mb_3_restroom_m',    to: 'mb_3_corridor', distance: 8,  type: 'door' },
  { from: 'mb_3_restroom_f',    to: 'mb_3_corridor', distance: 8,  type: 'door' },
  { from: 'mb_3_stair_e',       to: 'mb_3_corridor', distance: 5,  type: 'corridor' },
  { from: 'mb_3_lift',          to: 'mb_3_corridor', distance: 5,  type: 'corridor' },
  { from: 'mb_3_sidecorr',      to: 'mb_3_corridor', distance: 8,  type: 'corridor' },

  // ── AI & DS Block G — room ↔ corridor ────────────────────────────────────
  { from: 'ai_g_entrance',    to: 'ai_g_corridor',    distance: 10, type: 'corridor' },
  { from: 'ai_g_dept',        to: 'ai_g_corridor',    distance: 10, type: 'door' },
  { from: 'ai_g_research',    to: 'ai_g_corridor',    distance: 10, type: 'door' },
  { from: 'ai_g_ailab',       to: 'ai_g_corridor',    distance: 10, type: 'door' },
  { from: 'ai_g_robolab',     to: 'ai_g_corridor',    distance: 10, type: 'door' },
  { from: 'ai_g_cviplab',     to: 'ai_g_corridor',    distance: 10, type: 'door' },
  { from: 'ai_g_datascience', to: 'ai_g_corridor',    distance: 10, type: 'door' },
  { from: 'ai_g_disc_a',      to: 'ai_g_corridor',    distance: 10, type: 'door' },
  { from: 'ai_g_disc_b',      to: 'ai_g_corridor',    distance: 10, type: 'door' },
  { from: 'ai_g_faculty',     to: 'ai_g_corridor',    distance: 10, type: 'door' },
  { from: 'ai_g_hod',         to: 'ai_g_corridor',    distance: 10, type: 'door' },
  { from: 'ai_g_cse_aiml',    to: 'ai_g_corridor',    distance: 10, type: 'door' },
  { from: 'ai_g_lab1',        to: 'ai_g_corridor',    distance: 10, type: 'door' },
  { from: 'ai_g_lab2',        to: 'ai_g_corridor',    distance: 10, type: 'door' },
  { from: 'ai_g_seminar',     to: 'ai_g_corridor',    distance: 10, type: 'door' },
  { from: 'ai_g_project',     to: 'ai_g_corridor',    distance: 10, type: 'door' },
  { from: 'ai_g_restroom_m',  to: 'ai_g_corridor',    distance: 8,  type: 'door' },
  { from: 'ai_g_restroom_f',  to: 'ai_g_corridor',    distance: 8,  type: 'door' },
  { from: 'ai_g_stair',       to: 'ai_g_corridor',    distance: 5,  type: 'corridor' },
  { from: 'ai_g_sidecorr',    to: 'ai_g_corridor',    distance: 8,  type: 'corridor' },

  // ── AI & DS — adjacent rooms ──────────────────────────────────────────────
  { from: 'ai_g_dept',        to: 'ai_g_research',    distance: 5,  type: 'door' },
  { from: 'ai_g_ailab',       to: 'ai_g_robolab',     distance: 5,  type: 'door' },
  { from: 'ai_g_cviplab',     to: 'ai_g_datascience', distance: 5,  type: 'door' },
  { from: 'ai_g_disc_a',      to: 'ai_g_disc_b',      distance: 5,  type: 'door' },

  // ── Mechanical Block G — room ↔ corridor ──────────────────────────────────
  { from: 'mech_g_entrance',  to: 'mech_g_corridor',  distance: 10, type: 'corridor' },
  { from: 'mech_g_auto',      to: 'mech_g_corridor',  distance: 10, type: 'door' },
  { from: 'mech_g_renault',   to: 'mech_g_corridor',  distance: 10, type: 'door' },
  { from: 'mech_g_design',    to: 'mech_g_corridor',  distance: 10, type: 'door' },
  { from: 'mech_g_mfg1',      to: 'mech_g_corridor',  distance: 10, type: 'door' },
  { from: 'mech_g_mfg2',      to: 'mech_g_corridor',  distance: 10, type: 'door' },
  { from: 'mech_g_som',       to: 'mech_g_corridor',  distance: 10, type: 'door' },
  { from: 'mech_g_faculty',   to: 'mech_g_corridor',  distance: 10, type: 'door' },
  { from: 'mech_g_hod',       to: 'mech_g_corridor',  distance: 10, type: 'door' },
  { from: 'mech_g_sitout',    to: 'mech_g_corridor',  distance: 8,  type: 'door' },
  { from: 'mech_g_lab1',      to: 'mech_g_corridor',  distance: 10, type: 'door' },
  { from: 'mech_g_lab2',      to: 'mech_g_corridor',  distance: 10, type: 'door' },
  { from: 'mech_g_lab3',      to: 'mech_g_corridor',  distance: 10, type: 'door' },
  { from: 'mech_g_restroom_m',to: 'mech_g_corridor',  distance: 8,  type: 'door' },
  { from: 'mech_g_restroom_f',to: 'mech_g_corridor',  distance: 8,  type: 'door' },
  { from: 'mech_g_stair',     to: 'mech_g_corridor',  distance: 5,  type: 'corridor' },
  { from: 'mech_g_sidecorr',  to: 'mech_g_corridor',  distance: 8,  type: 'corridor' },

  // ── Mechanical — adjacent rooms ───────────────────────────────────────────
  { from: 'mech_g_renault',   to: 'mech_g_design',    distance: 5,  type: 'door' },
  { from: 'mech_g_mfg1',      to: 'mech_g_mfg2',      distance: 5,  type: 'door' },
  { from: 'mech_g_som',       to: 'mech_g_faculty',   distance: 5,  type: 'door' },
  { from: 'mech_g_hod',       to: 'mech_g_sitout',    distance: 5,  type: 'door' },
  { from: 'mech_g_lab1',      to: 'mech_g_lab2',      distance: 6,  type: 'door' },
  { from: 'mech_g_lab2',      to: 'mech_g_lab3',      distance: 6,  type: 'door' },

  // ── Auditorium 1 — room ↔ corridor ───────────────────────────────────────
  { from: 'aud_1_stair',      to: 'aud_1_corridor',   distance: 5,  type: 'corridor' },
  { from: 'aud_1_hall',       to: 'aud_1_corridor',   distance: 12, type: 'door' },
  { from: 'aud_1_stage',      to: 'aud_1_corridor',   distance: 12, type: 'door' },
  { from: 'aud_1_control',    to: 'aud_1_corridor',   distance: 10, type: 'door' },
  { from: 'aud_1_green',      to: 'aud_1_corridor',   distance: 10, type: 'door' },
  { from: 'aud_1_lobby',      to: 'aud_1_corridor',   distance: 8,  type: 'door' },
  { from: 'aud_1_interview',  to: 'aud_1_corridor',   distance: 10, type: 'door' },
  { from: 'aud_1_gd',         to: 'aud_1_corridor',   distance: 10, type: 'door' },
  { from: 'aud_1_restroom_m', to: 'aud_1_corridor',   distance: 8,  type: 'door' },
  { from: 'aud_1_restroom_f', to: 'aud_1_corridor',   distance: 8,  type: 'door' },
  { from: 'aud_1_stair_e',    to: 'aud_1_corridor',   distance: 5,  type: 'corridor' },

  // ── Auditorium 1 — stage adjacency ───────────────────────────────────────
  { from: 'aud_1_hall',       to: 'aud_1_stage',      distance: 8,  type: 'door' },
  { from: 'aud_1_stage',      to: 'aud_1_control',    distance: 6,  type: 'door' },
  { from: 'aud_1_stage',      to: 'aud_1_green',      distance: 6,  type: 'door' },
  { from: 'aud_1_lobby',      to: 'aud_1_hall',       distance: 10, type: 'door' },
  { from: 'aud_1_interview',  to: 'aud_1_gd',         distance: 6,  type: 'door' },

  // ── Cross-floor: Auditorium 1 → 2 ────────────────────────────────────────
  { from: 'aud_1_stair',      to: 'aud_2_stair',      distance: 30, type: 'stairs' },
  { from: 'aud_1_stair_e',    to: 'aud_2_stair_e',    distance: 30, type: 'stairs' },

  // ── Auditorium 2 — room ↔ corridor ───────────────────────────────────────
  { from: 'aud_2_stair',      to: 'aud_2_corridor',   distance: 5,  type: 'corridor' },
  { from: 'aud_2_hall',       to: 'aud_2_corridor',   distance: 12, type: 'door' },
  { from: 'aud_2_control',    to: 'aud_2_corridor',   distance: 10, type: 'door' },
  { from: 'aud_2_dining',     to: 'aud_2_corridor',   distance: 10, type: 'door' },
  { from: 'aud_2_stair_s',    to: 'aud_2_corridor',   distance: 5,  type: 'corridor' },
  { from: 'aud_2_storage',    to: 'aud_2_corridor',   distance: 8,  type: 'door' },
  { from: 'aud_2_restroom_m', to: 'aud_2_corridor',   distance: 8,  type: 'door' },
  { from: 'aud_2_restroom_f', to: 'aud_2_corridor',   distance: 8,  type: 'door' },
  { from: 'aud_2_stair_e',    to: 'aud_2_corridor',   distance: 5,  type: 'corridor' },

  // ── Cross-floor: Auditorium 2 → 3 ────────────────────────────────────────
  { from: 'aud_2_stair',      to: 'aud_3_stair',      distance: 30, type: 'stairs' },
  { from: 'aud_2_stair_s',    to: 'aud_3_stair_s',    distance: 30, type: 'stairs' },
  { from: 'aud_2_stair_e',    to: 'aud_3_stair_e',    distance: 30, type: 'stairs' },

  // ── Auditorium 3 — room ↔ corridor ───────────────────────────────────────
  { from: 'aud_3_stair',      to: 'aud_3_corridor',   distance: 5,  type: 'corridor' },
  { from: 'aud_3_suite1',     to: 'aud_3_corridor',   distance: 10, type: 'door' },
  { from: 'aud_3_suite2',     to: 'aud_3_corridor',   distance: 10, type: 'door' },
  { from: 'aud_3_suite3',     to: 'aud_3_corridor',   distance: 10, type: 'door' },
  { from: 'aud_3_lounge',     to: 'aud_3_corridor',   distance: 10, type: 'door' },
  { from: 'aud_3_dining',     to: 'aud_3_corridor',   distance: 10, type: 'door' },
  { from: 'aud_3_stair_s',    to: 'aud_3_corridor',   distance: 5,  type: 'corridor' },
  { from: 'aud_3_interview',  to: 'aud_3_corridor',   distance: 10, type: 'door' },
  { from: 'aud_3_meeting',    to: 'aud_3_corridor',   distance: 10, type: 'door' },
  { from: 'aud_3_restroom_m', to: 'aud_3_corridor',   distance: 8,  type: 'door' },
  { from: 'aud_3_restroom_f', to: 'aud_3_corridor',   distance: 8,  type: 'door' },
  { from: 'aud_3_stair_e',    to: 'aud_3_corridor',   distance: 5,  type: 'corridor' },

  // ── Amenity Centre G — room ↔ corridor ───────────────────────────────────
  { from: 'am_g_entrance',    to: 'am_g_corridor',    distance: 10, type: 'corridor' },
  { from: 'am_g_dining',      to: 'am_g_corridor',    distance: 10, type: 'door' },
  { from: 'am_g_foodcourt',   to: 'am_g_corridor',    distance: 10, type: 'door' },
  { from: 'am_g_billing',     to: 'am_g_corridor',    distance: 10, type: 'door' },
  { from: 'am_g_staff_dining',to: 'am_g_corridor',    distance: 10, type: 'door' },
  { from: 'am_g_pantry',      to: 'am_g_corridor',    distance: 10, type: 'door' },
  { from: 'am_g_storage',     to: 'am_g_corridor',    distance: 8,  type: 'door' },
  { from: 'am_g_kitchen',     to: 'am_g_corridor',    distance: 10, type: 'door' },
  { from: 'am_g_serving',     to: 'am_g_corridor',    distance: 10, type: 'door' },
  { from: 'am_g_restroom_m',  to: 'am_g_corridor',    distance: 8,  type: 'door' },
  { from: 'am_g_restroom_f',  to: 'am_g_corridor',    distance: 8,  type: 'door' },
  { from: 'am_g_stair',       to: 'am_g_corridor',    distance: 5,  type: 'corridor' },
  { from: 'am_g_sidearea',    to: 'am_g_corridor',    distance: 8,  type: 'corridor' },

  // ── Amenity adjacent rooms G ──────────────────────────────────────────────
  { from: 'am_g_dining',      to: 'am_g_foodcourt',   distance: 8,  type: 'door' },
  { from: 'am_g_foodcourt',   to: 'am_g_billing',     distance: 5,  type: 'door' },
  { from: 'am_g_kitchen',     to: 'am_g_serving',     distance: 6,  type: 'door' },
  { from: 'am_g_staff_dining',to: 'am_g_pantry',      distance: 5,  type: 'door' },

  // ── Cross-floor: Amenity G → 1 ───────────────────────────────────────────
  { from: 'am_g_stair',       to: 'am_1_stair',       distance: 30, type: 'stairs' },

  // ── Amenity Centre 1 — room ↔ corridor ───────────────────────────────────
  { from: 'am_1_stair',         to: 'am_1_corridor',  distance: 5,  type: 'corridor' },
  { from: 'am_1_supermarket',   to: 'am_1_corridor',  distance: 10, type: 'door' },
  { from: 'am_1_boys_parlour',  to: 'am_1_corridor',  distance: 10, type: 'door' },
  { from: 'am_1_girls_parlour', to: 'am_1_corridor',  distance: 10, type: 'door' },
  { from: 'am_1_indoor_games',  to: 'am_1_corridor',  distance: 10, type: 'door' },
  { from: 'am_1_gym',           to: 'am_1_corridor',  distance: 10, type: 'door' },
  { from: 'am_1_music',         to: 'am_1_corridor',  distance: 10, type: 'door' },
  { from: 'am_1_guest',         to: 'am_1_corridor',  distance: 10, type: 'door' },
  { from: 'am_1_stair_e',       to: 'am_1_corridor',  distance: 5,  type: 'corridor' },
  { from: 'am_1_hall',          to: 'am_1_corridor',  distance: 10, type: 'door' },
  { from: 'am_1_restroom_m',    to: 'am_1_corridor',  distance: 8,  type: 'door' },
  { from: 'am_1_restroom_f',    to: 'am_1_corridor',  distance: 8,  type: 'door' },
  { from: 'am_1_storage',       to: 'am_1_corridor',  distance: 8,  type: 'door' },
  { from: 'am_1_sidecorr',      to: 'am_1_corridor',  distance: 8,  type: 'corridor' },

  // ── Amenity 1 — adjacent rooms ────────────────────────────────────────────
  { from: 'am_1_boys_parlour',  to: 'am_1_girls_parlour', distance: 5, type: 'door' },
  { from: 'am_1_indoor_games',  to: 'am_1_gym',           distance: 5, type: 'door' },
  { from: 'am_1_music',         to: 'am_1_guest',         distance: 5, type: 'door' },

  // ── Medical Centre G — room ↔ corridor ───────────────────────────────────
  { from: 'med_g_entrance',   to: 'med_g_corridor',   distance: 10, type: 'corridor' },
  { from: 'med_g_reception',  to: 'med_g_corridor',   distance: 10, type: 'door' },
  { from: 'med_g_waiting',    to: 'med_g_corridor',   distance: 10, type: 'door' },
  { from: 'med_g_clinic1',    to: 'med_g_corridor',   distance: 10, type: 'door' },
  { from: 'med_g_clinic2',    to: 'med_g_corridor',   distance: 10, type: 'door' },
  { from: 'med_g_doctor',     to: 'med_g_corridor',   distance: 10, type: 'door' },
  { from: 'med_g_pharmacy',   to: 'med_g_corridor',   distance: 10, type: 'door' },
  { from: 'med_g_ward',       to: 'med_g_corridor',   distance: 10, type: 'door' },
  { from: 'med_g_rest',       to: 'med_g_corridor',   distance: 10, type: 'door' },
  { from: 'med_g_restroom',   to: 'med_g_corridor',   distance: 8,  type: 'door' },
  { from: 'med_g_storage',    to: 'med_g_corridor',   distance: 8,  type: 'door' },

  // ── Medical adjacent rooms ────────────────────────────────────────────────
  { from: 'med_g_reception',  to: 'med_g_waiting',    distance: 5,  type: 'door' },
  { from: 'med_g_clinic1',    to: 'med_g_clinic2',    distance: 5,  type: 'door' },
  { from: 'med_g_doctor',     to: 'med_g_pharmacy',   distance: 5,  type: 'door' },
  { from: 'med_g_ward',       to: 'med_g_rest',       distance: 8,  type: 'door' },

  // ── NCC & NSS G — room ↔ corridor ────────────────────────────────────────
  { from: 'ncc_g_entrance',   to: 'ncc_g_corridor',   distance: 10, type: 'corridor' },
  { from: 'ncc_g_ncc_office', to: 'ncc_g_corridor',   distance: 10, type: 'door' },
  { from: 'ncc_g_nss_office', to: 'ncc_g_corridor',   distance: 10, type: 'door' },
  { from: 'ncc_g_hall',       to: 'ncc_g_corridor',   distance: 10, type: 'door' },
  { from: 'ncc_g_storage',    to: 'ncc_g_corridor',   distance: 8,  type: 'door' },
  { from: 'ncc_g_meeting',    to: 'ncc_g_corridor',   distance: 10, type: 'door' },
  { from: 'ncc_g_ext',        to: 'ncc_g_corridor',   distance: 10, type: 'door' },
  { from: 'ncc_g_multi',      to: 'ncc_g_corridor',   distance: 10, type: 'door' },
  { from: 'ncc_g_restroom_m', to: 'ncc_g_corridor',   distance: 8,  type: 'door' },
  { from: 'ncc_g_restroom_f', to: 'ncc_g_corridor',   distance: 8,  type: 'door' },
  { from: 'ncc_g_storage2',   to: 'ncc_g_corridor',   distance: 8,  type: 'door' },

  // ── NCC adjacent rooms ────────────────────────────────────────────────────
  { from: 'ncc_g_ncc_office', to: 'ncc_g_nss_office', distance: 10, type: 'door' },
  { from: 'ncc_g_hall',       to: 'ncc_g_multi',      distance: 10, type: 'door' },
  { from: 'ncc_g_storage',    to: 'ncc_g_meeting',    distance: 10, type: 'door' },

  // ── Mechanical side utility connection ────────────────────────────────────
  { from: 'mech_g_side',      to: 'mech_g_corridor',  distance: 10, type: 'door' },

  // ── Cross-Building Campus Walkways (no hostels) ───────────────────────────
  { from: 'mb_g_entrance',    to: 'ai_g_entrance',    distance: 10, type: 'walkway' },
  { from: 'mb_g_entrance',    to: 'aud_1_lobby',      distance: 10, type: 'walkway' },
  { from: 'mb_g_entrance',    to: 'am_g_entrance',    distance: 10, type: 'walkway' },
  { from: 'mb_g_entrance',    to: 'med_g_entrance',   distance: 10, type: 'walkway' },
  { from: 'ai_g_entrance',    to: 'mech_g_entrance',  distance: 10, type: 'walkway' },
  { from: 'med_g_entrance',   to: 'ncc_g_entrance',   distance: 10, type: 'walkway' },
  { from: 'am_g_entrance',    to: 'aud_1_lobby',      distance: 10, type: 'walkway' },
];

// ─────────────────────────────────────────────────────────────────────────────
// EXTRACTED REAL IMAGES FROM HTTPS://CAMPUSTOUR.SECE.AC.IN/ (NO HOSTELS)
// ─────────────────────────────────────────────────────────────────────────────
const SECE_MEDIA = 'https://campustour.sece.ac.in/media/';

export const SECE_ASSETS = {
  logo: 'https://campustour.sece.ac.in/skin/Image_07BB6957_0962_F411_4190_47EC13AE53CB_en.png',
  floorButtons: {
    '3': 'https://campustour.sece.ac.in/skin/Image_09187F66_2610_ED35_41C3_3C66881D1E16_en.jpg',
    '2': 'https://campustour.sece.ac.in/skin/Image_09769BE2_2610_152D_41B3_C56AAC8004E2_en.jpg',
    '1': 'https://campustour.sece.ac.in/skin/Image_0945650A_2670_32FD_41B7_9FEAE7325A2A_en.jpg',
    'G': 'https://campustour.sece.ac.in/skin/Image_0942E98F_2610_15F2_41BA_7EDDE3E3427A_en.jpg',
  },
};

export const ROOM_IMAGES = {
  // Main Block — Ground Floor
  mb_g_entrance:     `${SECE_MEDIA}panorama_38640F10_2477_9EE1_41B4_BE2C7F84C615_t.jpg`,
  mb_g_reception:    `${SECE_MEDIA}panorama_1FC524BB_09A2_1C11_41A1_D166FC0B10D9_t.jpg`,
  mb_g_helpdesk:     `${SECE_MEDIA}panorama_479DF30F_6ADE_2602_41D7_11684E0CAB0B_t.jpg`,
  mb_g_admin:        `${SECE_MEDIA}panorama_47AD029D_6AC6_2606_41CB_111AF7FC23E8_t.jpg`,
  mb_g_boardroom:    `${SECE_MEDIA}panorama_1D2674F3_09AE_1C11_417E_05B0A5141368_t.jpg`,
  mb_g_ignite:       `${SECE_MEDIA}panorama_47C1D488_6ACE_620E_41D6_FD5008BAC5C5_t.jpg`,
  mb_g_coworking:    `${SECE_MEDIA}panorama_1CA2D310_09AE_15EF_419C_03A91B8CB2D0_t.jpg`,
  mb_g_library:      `${SECE_MEDIA}panorama_60E7D410_4BFE_C1D0_41D1_BE32809F6E44_t.jpg`,
  mb_g_atrium:       `${SECE_MEDIA}panorama_3865DB6A_6ADA_E602_417E_7AE715D17AE0_t.jpg`,
  mb_g_smartclass:   `${SECE_MEDIA}panorama_5568DBB6_6A4F_E602_41B7_CAEC873F9411_t.jpg`,
  mb_g_hec:          `${SECE_MEDIA}panorama_98186C73_8E05_8CE0_41D1_1607B3E2C721_t.jpg`,
  mb_g_rapidproto:   `${SECE_MEDIA}panorama_1C2070F0_09A2_142F_417F_43FDC8B0D6E8_t.jpg`,
  mb_g_robotics:     `${SECE_MEDIA}panorama_67E44D0C_4263_39FD_41AF_56D0E3CE1232_t.jpg`,

  // Main Block — First Floor
  mb_1_corridor:     `${SECE_MEDIA}panorama_1979C84C_0C53_3D7B_4196_603240152368_t.jpg`,
  mb_1_makerspace:   `${SECE_MEDIA}panorama_7573F6B9_6A46_2E0E_41D6_71D6926BA4B3_t.jpg`,
  mb_1_coworking:    `${SECE_MEDIA}panorama_1CA2D310_09AE_15EF_419C_03A91B8CB2D0_t.jpg`,

  // Main Block — Second Floor
  mb_2_corridor:     `${SECE_MEDIA}panorama_172966E9_0C51_753A_41A2_6B4A818F3954_t.jpg`,
  mb_2_codestudio:   `${SECE_MEDIA}panorama_38C1FA25_2610_7736_41A0_6539B4B05459_t.jpg`,
  mb_2_cce:          `${SECE_MEDIA}panorama_3844FCCB_2610_1372_41B3_4C287585B7DA_t.jpg`,

  // Main Block — Third Floor (IT Centre)
  mb_3_corridor:        `${SECE_MEDIA}panorama_4A9FC7DE_6A46_6E02_41A2_B428876B77CD_t.jpg`,
  mb_3_itcentre_lobby:  `${SECE_MEDIA}panorama_1E0891E3_0CB1_3696_4192_8305094D0665_t.jpg`,
  mb_3_it_auditorium:   `${SECE_MEDIA}panorama_1E0BCA22_0CB3_5596_41A4_222C2265B04D_t.jpg`,
  mb_3_datascience:     `${SECE_MEDIA}panorama_1E0B3ECF_0CB2_EAAE_4196_BE71A1C04BF2_t.jpg`,
  mb_3_informatica:     `${SECE_MEDIA}panorama_1E0B5EA1_0CB3_2A92_418E_95D1F6171E15_t.jpg`,
  mb_3_aiml:            `${SECE_MEDIA}panorama_1E0BDDCA_0CB3_EE91_4153_549995A0BF5D_t.jpg`,
  mb_3_fsjava:          `${SECE_MEDIA}panorama_1E0B3D23_0CB3_2F96_4192_8CFD3397A5EE_t.jpg`,
  mb_3_iot:             `${SECE_MEDIA}panorama_1E0BAB97_0CB3_6ABE_41A6_47976763AE60_t.jpg`,
  mb_3_cloudlab:        `${SECE_MEDIA}panorama_25ADA351_0C4E_D36A_419D_0335D7145AEE_t.jpg`,
  mb_3_iotlab:          `${SECE_MEDIA}panorama_24CBC250_0C51_4D6A_41A7_788D6C24B65C_t.jpg`,
  mb_3_thermal:         `${SECE_MEDIA}panorama_194DF1F0_0C51_4F2B_419B_F2EECEFC4439_t.jpg`,
  mb_3_eeelab:          `${SECE_MEDIA}panorama_19537927_0C51_3F35_4197_84180A7E268B_t.jpg`,

  // AI & DS Block
  ai_g_entrance:     `${SECE_MEDIA}panorama_076DABF9_2610_151E_41C2_EC0BF1621577_t.jpg`,

  // Mechanical Block
  mech_g_entrance:   `${SECE_MEDIA}panorama_7DAAD6AF_69F9_EE02_41C7_EAF2A160C99A_t.jpg`,

  // Auditorium & Guest Block
  aud_1_hall:        `${SECE_MEDIA}panorama_1979F903_0C53_7CEE_419E_18448ED7145C_t.jpg`,
  aud_1_gd:          `${SECE_MEDIA}panorama_2571293C_0C53_3F1B_41A6_C9B9A3D7F393_t.jpg`,
  aud_1_interview:   `${SECE_MEDIA}panorama_2585633E_0C53_3316_416B_39E05A491514_t.jpg`,
  aud_2_hall:        `${SECE_MEDIA}panorama_15D6E808_0C51_3CFB_419D_73785FE25438_t.jpg`,
  aud_2_dining:      `${SECE_MEDIA}panorama_15D61090_0C51_CDEB_41A5_92B24C5996A9_t.jpg`,
  aud_3_suite1:      `${SECE_MEDIA}panorama_1A5159C3_0BB1_D696_4192_FDC4AB0AE88A_t.jpg`,
  aud_3_dining:      `${SECE_MEDIA}panorama_15D61090_0C51_CDEB_41A5_92B24C5996A9_t.jpg`,

  // Amenity Centre
  am_g_entrance:     `${SECE_MEDIA}panorama_66BC6E61_69DA_7E01_41B5_DDFFDE6BC632_t.jpg`,
  am_g_staff_dining: `${SECE_MEDIA}panorama_1A519899_0BB1_76B2_418F_5D9F1E0542A8_t.jpg`,
  am_1_corridor:     `${SECE_MEDIA}panorama_5C844F5D_4263_D81C_41C5_5F4FEDB73806_t.jpg`,
  am_1_boys_parlour: `${SECE_MEDIA}panorama_2F4DED16_3C36_0E7D_41A1_F6C9F6154BB7_t.jpg`,
  am_1_girls_parlour:`${SECE_MEDIA}panorama_1A50B225_0BB1_5592_419A_37BCCB20D1D1_t.jpg`,
  am_1_indoor_games: `${SECE_MEDIA}panorama_1A50A97B_0BB1_5676_419E_6003ED7FA4C1_t.jpg`,
  am_1_gym:          `${SECE_MEDIA}panorama_1A50CE47_0BB1_2D9E_41A1_246A03C77D59_t.jpg`,
  am_1_music:        `${SECE_MEDIA}panorama_1A53160B_0BB2_DD96_4186_652A33B131B5_t.jpg`,
  am_1_guest:        `${SECE_MEDIA}panorama_1A5159C3_0BB1_D696_4192_FDC4AB0AE88A_t.jpg`,

  // Medical & NCC/NSS
  med_g_entrance:    `${SECE_MEDIA}panorama_60CC5953_7246_20D8_41CD_B9CE0F437976_t.jpg`,
  med_g_reception:   `${SECE_MEDIA}panorama_614D197C_7246_20C8_41A0_DD4E300930A5_t.jpg`,
  ncc_g_entrance:    `${SECE_MEDIA}panorama_3793FE21_23B7_9F23_4186_15619ABCE9FF_t.jpg`,
};
