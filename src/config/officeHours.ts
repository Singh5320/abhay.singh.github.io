type OfficeHoursConfig = {
  bookingUrl?: string
  timezone: string
  duration: number
  topics: readonly { label: string; status?: string }[]
  available: boolean
  description: string
  footer?: string
}

export const officeHours: OfficeHoursConfig = {
  timezone: 'Asia/Kolkata',
  duration: 30,
  topics: [{ label: 'Product advice' }, { label: 'Idea validation' }],
  available: false,
  description: 'Book a video call to talk through a product question or an idea you want to test.',
}
