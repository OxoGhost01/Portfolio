// two files per photo: "<src>-small.webp" (640 px wide, on the page) and "<src>.webp" (w x h, when it is opened)
export type Photo = { src: string; w: number; h: number; caption: string };

export type Build = {
  id: string;
  name: string;
  status: "Working" | "Failed" | "Coming soon";
  date?: string;
  story: string[];
  tags?: string[];
  credit?: { label: string; name: string; url: string };
  // columns of photos, each one read from top to bottom
  photos?: Photo[][];
};

export const builds: Build[] = [
  {
    id: "cat-food-dispenser", name: "Cat food dispenser", status: "Working", date: "Dec 2022", tags: ["3D printing", "Soldering", "Arduino"],
    story: [
      "My first big project to mix 3D printing, Arduino hardware and embedded code. I found a 3D model on Cults3D and decided to give it a try: I bought the model and the hardware, printed it all, put the pieces together and soldered the Arduino to the motor driver.",
      "Then came the software: I wrote the program that feeds my cat at two programmable times, each with its own quantity. The settings are saved in EEPROM, so a power failure doesn't erase them.",
    ],
    credit: { label: "3D model", name: "Pet-Feeder by DaMaJu", url: "https://cults3d.com/:6898" },
    photos: [
      [
        {
          src: "/images/distrib/d_full", w: 1125, h: 2000,
          caption: "The finished dispenser. The bottle holds the food, the orange part pushes it into the bowl, the black box decides when.",
        },
      ],
      [
        { src: "/images/distrib/d_screen", w: 2000, h: 1500, caption: "The front panel: the current time, and the two feeding times below it." },
        { src: "/images/distrib/d_inside", w: 2000, h: 1500, caption: "Inside the box: the screen and its buttons on the left, the motor driver on the right." },
        { src: "/images/distrib/d_variateur", w: 2000, h: 1500, caption: "The motor driver, wired to the Arduino and to the motor." },
      ],
    ],
  },
  {
    id: "switch-lite", name: "Switch Lite mod", status: "Failed", date: "Feb 2026", tags: ["Soldering", "Teardown"],
    story: [
      "A friend and I like to take things apart. This time we bought a broken Switch Lite just for that, to see how hard it really is to mod one, and how fun it could be.",
      "The mod adds three parts to the main board, and one of them, the orange flex cable, is so small that we had a really hard time soldering it. We ended up burning its connector, so this attempt is dead. With a new one, I'm sure we would have made it.",
      "It was still fascinating to see the inside of a Switch Lite, how they designed it, and how three added parts can make homebrew possible.",
    ],
    photos: [
      [
        {
          src: "/images/switch/s_global", w: 1500, h: 2000,
          caption: "The Switch Lite, opened. The small black board with a raspberry on its chip is one of the three added parts.",
        },
        { src: "/images/switch/s_cpu", w: 1500, h: 2000, caption: "Another added part: the black flex cable around the processor, soldered at SP1 and SP2." },
      ],
      [
        { src: "/images/switch/s_cpu_zoomed", w: 1500, h: 2000, caption: "SP1 and SP2 up close. The smallest solder joints are the ones right next to the processor." },
        { src: "/images/switch/s_cpu_patched", w: 1500, h: 2000, caption: "The same cable, with the end that plugs into the added board on the left." },
      ],
      [
        { src: "/images/switch/s_battery_test", w: 1500, h: 2000, caption: "Checking the battery with a multimeter." },
        { src: "/images/switch/s_final", w: 2000, h: 1500, caption: "The three added parts together: the board seen from behind, the black flex cable, and the orange one we burned." },
      ],
    ],
  },
  {
    id: "homelab", name: "Homelab server", status: "Working", date: "Jan 2026", tags: ["Homelab", "Hardware", "Dell PowerEdge R520"],
    story: [
      "A professor at my school gave me this Dell PowerEdge R520 for free. The catch: a lot of it was missing. No disks and no caddies to hold them, no power supply, no RAM (I expected that one), and only 3 of its 6 fans. The fans turned out to be the most expensive part.",
      "Its first job was to train TrackmanAI, my agent that learns to drive in TMNF. Now it hosts game servers for my friends and me, and compiles the kernel and the base of Kira Linux.",
    ],
    photos: [
      [
        { src: "/images/r520/r_inside", w: 2000, h: 1861, caption: "As I got it: two processors under their heatsinks, empty RAM slots, and three fans out of six." },
        { src: "/images/r520/r_front", w: 2000, h: 526, caption: "The front, with the first three disks in their caddies." },
        { src: "/images/r520/r_bios", w: 2000, h: 1026, caption: "It boots, and the BIOS sees both processors: two Xeon E5-2430, 12 cores in total." },
      ],
      [
        { src: "/images/r520/r_rear", w: 2000, h: 977, caption: "The back. The big empty bay on the right is where the power supplies go." },
        { src: "/images/r520/r_cpu", w: 1539, h: 2000, caption: "One of the two Xeons in its socket, without its heatsink." },
      ],
    ],
  },
];
