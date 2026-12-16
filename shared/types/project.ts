// Shape of a row in the Supabase `projects` table. Shared by the server route and the app.

export type TitleStyle = 'solid' | 'outline' | 'pale'

export interface ProjectRow {
  slug: string
  kicker: string | null
  title_top: string
  title_top_style: TitleStyle
  title_bottom: string | null
  title_bottom_style: TitleStyle
  body: string
  tools: string[]
  image_url: string | null
  image_alt: string | null
  /** 'phone' = a phone screen with rounded corners, 4 x 9 grid cells. */
  image_format: 'cover' | 'phone'
  caption: string | null
  live_url: string | null
}
