import { getImage } from 'astro:assets'
import photo from '../assets/konstantinos-voulgaris.png'

export const name = 'Konstantinos Voulgaris'
export const portrait = await getImage({
  src: photo,
  width: 432,
  widths: [144, 288, 432],
  format: 'webp',
  quality: 85
})
export const profiles = {
  linkedIn: 'https://www.linkedin.com/in/konvoulgaris/',
  github: 'https://github.com/konvoulgaris'
}
