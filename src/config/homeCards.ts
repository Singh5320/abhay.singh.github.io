import portrait from '../assets/abhay-portrait.png'
import resume from '../assets/abhay-singh-resume.pdf'
import connaughtPlace from '../assets/connaught-place.jpg'
import reine from '../assets/gallery-reine.jpg'
import milford from '../assets/gallery-milford.jpg'
import grindelwald from '../assets/gallery-grindelwald.jpg'
import chhath from '../assets/gallery-chhath.jpg'
import bengalTiger from '../assets/gallery-bengal-tiger.jpg'

export type PublicContact = {
  name: string
  givenName: string
  familyName: string
  portrait: string
  email?: string
  linkedin?: string
  x?: string
  resume?: string
}

export const contact: PublicContact = {
  name: 'Abhay Singh',
  givenName: 'Abhay',
  familyName: 'Singh',
  portrait,
  email: 'Abhaykr9015@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abhay-singh-b48317224/',
  x: 'https://x.com/Abhaysingh7_',
  resume,
}

export type GalleryPhoto = {
  src: string
  alt: string
  location: string
  caption?: string
  date?: string
  focalPoint?: string
  credit?: { author: string; source: string; license: string; licenseUrl: string; adjacent?: boolean }
}

export const galleryPhotos: readonly GalleryPhoto[] = [
  {
    src: connaughtPlace,
    alt: 'Photograph of Connaught Place in Delhi',
    location: 'Connaught Place, Delhi, India',
    focalPoint: '50% 50%',
  },
  {
    src: reine,
    alt: "Fishing village beside a fjord and steep peaks in Reine",
    location: "Reine, Lofoten Islands, Norway",
    focalPoint: "67% 50%",
    date: "2005-07",
    credit: {
      author: "Keihuli",
      source: "https://commons.wikimedia.org/wiki/File:Reine_Lofoten_2005.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
  },
  {
    src: milford,
    alt: "Steep mountains framing the water at Milford Sound",
    location: "Milford Sound, New Zealand",
    focalPoint: "53% 50%",
    credit: {
      author: "Benjamin Ashton",
      source: "https://unsplash.com/photos/RreZ7P4iNiw",
      license: "Unsplash License",
      licenseUrl: "https://unsplash.com/license",
    },
  },
  {
    src: grindelwald,
    alt: "Swiss chalets and green meadows beneath the mountains",
    location: "Grindelwald, Switzerland",
    focalPoint: "50% 53%",
    credit: {
      author: "Sophia DeWald",
      source: "https://unsplash.com/photos/RTeyimkVjSM",
      license: "Unsplash License",
      licenseUrl: "https://unsplash.com/license",
    },
  },
  {
    src: chhath,
    alt: "Worshippers gathered for morning Chhath Puja prayers in Patna",
    location: "Chhath Puja, Patna, Bihar",
    focalPoint: "54% 52%",
    date: "2022-10-31",
    credit: {
      author: "AajeevSingh01",
      source: "https://commons.wikimedia.org/wiki/File:Offering_prayers_to_Sun_God_in_Chhath_Puja_,Bihar.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  {
    src: bengalTiger,
    alt: "A Bengal tiger amid dry leaves in Ranthambore National Park",
    location: "Ranthambore National Park, India",
    focalPoint: "42% 50%",
    date: "2023-03-18",
    credit: {
      author: "Giles Laurent",
      source: "https://commons.wikimedia.org/wiki/File:080_Bengal_tiger_in_Ranthambore_National_Park_Photo_by_Giles_Laurent.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      adjacent: true,
    },
  },
]
