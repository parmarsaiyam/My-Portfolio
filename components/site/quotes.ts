export type Quote = { text: string; author: string }

/**
 * The pool the closing block draws from.
 *
 * Deliberately not motivational-poster material. These are working lines about
 * curiosity, failure and craft, which is what the pages they sit under are
 * actually about. Each page seeds its own starting point so two pages open on
 * different quotes, and the client reshuffles per visit.
 */
export const QUOTES: Quote[] = [
  {
    text: "Imagination is more important than knowledge. Knowledge is limited; imagination encircles the world.",
    author: "Albert Einstein",
  },
  {
    text: "The first principle is that you must not fool yourself, and you are the easiest person to fool.",
    author: "Richard Feynman",
  },
  {
    text: "Testing shows the presence, not the absence, of bugs.",
    author: "Edsger W. Dijkstra",
  },
  {
    text: "Somewhere, something incredible is waiting to be known.",
    author: "Carl Sagan",
  },
  {
    text: "Simplicity is a great virtue, but it requires hard work to achieve it and education to appreciate it.",
    author: "Edsger W. Dijkstra",
  },
  {
    text: "I have not failed. I have just found ten thousand ways that won't work.",
    author: "Thomas Edison",
  },
  {
    text: "Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.",
    author: "Marie Curie",
  },
  {
    text: "The computer was born to solve problems that did not exist before.",
    author: "Bill Gates",
  },
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela",
  },
  {
    text: "Any sufficiently advanced technology is indistinguishable from magic.",
    author: "Arthur C. Clarke",
  },
  {
    text: "Programs must be written for people to read, and only incidentally for machines to execute.",
    author: "Harold Abelson",
  },
  {
    text: "The science of today is the technology of tomorrow.",
    author: "Edward Teller",
  },
  {
    text: "Study hard what interests you the most, in the most undisciplined, irreverent and original manner possible.",
    author: "Richard Feynman",
  },
  {
    text: "Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away.",
    author: "Antoine de Saint-Exupéry",
  },
  {
    text: "An expert is a person who has made all the mistakes that can be made in a very narrow field.",
    author: "Niels Bohr",
  },
  {
    text: "The good thing about science is that it's true whether or not you believe in it.",
    author: "Neil deGrasse Tyson",
  },
  {
    text: "Life is not easy for any of us. But what of that? We must have perseverance and above all confidence in ourselves.",
    author: "Marie Curie",
  },
  {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
  },
]

/**
 * A stable starting index per route, so the server and the first client render
 * agree and two different pages don't open on the same line. The client
 * reshuffles from here on mount.
 */
export function seedIndex(key: string) {
  let hash = 0
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) % 100000
  }
  return hash % QUOTES.length
}
