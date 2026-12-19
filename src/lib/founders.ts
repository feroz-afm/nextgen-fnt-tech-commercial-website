export type Founder = {
  name: string;
  role: string;
  department: string;
  /** Photo in public/founders, cropped to 4:5. */
  photo: string;
};

/**
 * The three founders of NextGen FNT Tech, as provided (all three are Founders). All are
 * Computer Science & Engineering students. Only add details they confirm.
 */
export const founders: Founder[] = [
  {
    name: "Md Feroz Ahmed",
    role: "Founder",
    department: "Computer Science & Engineering",
    photo: "/founders/md-feroz-ahmed.jpg",
  },
  {
    name: "Md Toufic Hasan",
    role: "Founder",
    department: "Computer Science & Engineering",
    photo: "/founders/md-toufic-hasan.jpg",
  },
  {
    name: "Md Naim Babu",
    role: "Founder",
    department: "Computer Science & Engineering",
    photo: "/founders/md-naim-babu.jpg",
  },
];
