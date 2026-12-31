// Every session, newest first. This one list feeds the home, Sessions and Music pages.
//
// To add one: put a few 1280x720 stills in public/sessions/ and add an entry at the top.
//   stills    [file name without .webp, how far across the face is in percent]. The first is the main one,
//             and the picture turns through the rest as you move across it
//   art       the collage. shape is one from src/art/shapes.js, cut is a still with its background removed
//             (public/cutouts/, same name and size as the still), paper is a colour pair from Collage.jsx
//   minutes   how long the video is
//   credits   only what differs from CREW
//   bandcamp  optional. The album id is in the Bandcamp page's Share / Embed code

export const YOUTUBE = "https://www.youtube.com/@fishbowl.sessions";

const CREW = { "Directed, shot and edited": "Owen Smith", "Audio recorded": "Robert Glazer" };
const CREW_WITH_PRODUCER = { "Directed, shot and edited": "Owen Smith", "Audio recorded and mixed": "Robert Glazer", Produced: "Carol Newhart" };

export const sessions = [
  {
    slug: "lucky-gold-jr", artist: "Lucky Gold Jr.", place: "San Vicente Mountain Park", date: "2026-12-04",
    video: "TIV4MbB9ON8", minutes: 10,
    art: { shape: "hills", cut: ["lucky-1", 50], paper: "sky" },
    stills: [["lucky-1", 50], ["lucky-2", 45], ["lucky-3", 35]],
    songs: ["Heelflip", "Dear Nora", "Don’t Fight I Love You"], credits: CREW_WITH_PRODUCER,
  },
  {
    slug: "trinity-ace", artist: "Trinity Ace", place: "Devils Gate Reservoir", date: "2026-11-20",
    video: "iopYKgYm7fE", minutes: 9,
    art: { shape: "eucalyptus", cut: ["trinity-1", 92], paper: "blue" },
    stills: [["trinity-0", 52], ["trinity-1", 92], ["trinity-2", 59], ["trinity-3", 52]],
    songs: ["Martyr", "Sugar Water"], credits: CREW_WITH_PRODUCER,
    bandcamp: { album: 2712260070, title: "Learning to Be a Cowboy on the Horse That Broke My Arm", url: "https://trinityace.bandcamp.com/album/learning-to-be-a-cowboy-on-the-horse-that-broke-my-arm" },
  },
  {
    slug: "patrick-ryan", artist: "Patrick Ryan", place: "Laurel Canyon", date: "2026-10-29",
    video: "MhV3XyjK0cw", minutes: 6,
    art: { shape: "laurel", cut: ["patrick-3", 48], paper: "sky" },
    stills: [["patrick-3", 48], ["patrick-1", 57]],
    songs: ["Worm", "Touchdown Runner"], credits: { Bass: "Huddy Allen", ...CREW },
  },
  {
    slug: "buddy-sartor", artist: "Buddy Sartor", place: "Placerita Canyon State Park", date: "2026-10-24",
    video: "urrabMkDykQ", minutes: 11,
    art: { shape: "trees", cut: ["buddy-3", 57], paper: "black" },
    stills: [["buddy-1", 59], ["buddy-3", 57], ["buddy-2", 45]],
    songs: ["Crowded Room", "Magnificent", "The Bugs Rebellion"], credits: CREW,
    bandcamp: { album: 3393511793, title: "The Early Songs", url: "https://buddysartor.bandcamp.com/album/the-early-songs" },
  },
  {
    slug: "superhero", artist: "Superhero", place: "Sunnynook River Park", date: "2026-10-19",
    video: "aRnfU9xBjOA", minutes: 9,
    art: { shape: "river", cut: ["superhero-1", 57], paper: "blue" },
    stills: [["superhero-2", 30], ["superhero-1", 57], ["superhero-3", 45]],
    songs: ["Stars", "Mothflies", "Child’s Eyes"], credits: CREW,
  },
  {
    slug: "finnish-postcard", artist: "Finnish Postcard", place: "Placerita Canyon State Park", date: "2026-10-01",
    video: "Bof7Wjf2tmg", minutes: 10,
    art: { shape: "grass", cut: ["finnish-2", 30], paper: "sky" },
    stills: [["finnish-2", 30], ["finnish-1", 54], ["finnish-3", 10]],
    songs: ["4th of July", "Memory Grove", "Attic Room"], credits: CREW,
    bandcamp: { album: 4040973235, title: "Sacred Monday Morning Mixtape", url: "https://finnishpostcard.bandcamp.com/album/sacred-monday-morning-mixtape" },
  },
  {
    slug: "james-eichman", artist: "James Eichman", place: "Colorado Street Bridge", date: "2026-09-09",
    video: "Ay31dsGNFh4", minutes: 11,
    art: { shape: "bridge", cut: ["james-3", 55], paper: "white" },
    stills: [["james-3", 55], ["james-1", 35], ["james-2", 55]],
    songs: ["On the Walls of My Old Bedroom", "After the Coast Is Clear", "I Am Not the Person That You Knew"], credits: CREW,
    bandcamp: { album: 3054712034, title: "St. Catherine Street", url: "https://jameseichman.bandcamp.com/album/st-catherine-street" },
  },
  {
    slug: "matt-haze", artist: "Matt Haze", place: "Topanga Time Tunnel", date: "2026-09-08",
    video: "vBwV-M-bZCY", minutes: 12,
    art: { shape: "tunnel", cut: ["matt-2", 59], paper: "black" },
    stills: [["matt-2", 59], ["matt-1", 54], ["matt-3", 48]],
    songs: ["Nothing/Everything", "Run Through", "Stability"], credits: CREW,
  },
  {
    slug: "oscar-lindsey", artist: "Oscar Lindsey", place: "Will Rogers State Beach", date: "2026-06-10",
    video: "gY456pjFyFs", minutes: 16,
    art: { shape: "waves", cut: ["oscar-0", 50], paper: "sky" },
    stills: [["oscar-1", 50], ["oscar-2", 41], ["oscar-0", 50]],
    songs: ["Metal Through Her Lips", "Sunshine", "Big Star"], credits: CREW,
    bandcamp: { album: 3041163360, title: "Sunshine", url: "https://oscarlindsey.bandcamp.com/album/sunshine" },
  },
];

export const src = ([file]) => `/sessions/${file}.webp`;

export const monthOf = (session) =>
  new Date(session.date).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
